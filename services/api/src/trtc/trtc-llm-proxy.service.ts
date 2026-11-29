// ============================================================================
// 数字人语音转发检查：一轮对话的处理
//
// 数字人的语音对话由腾讯云去调大模型，默认不经过本进程，文字通道的遮盖、违禁词、输出检查
// 在那条路上一条都没有。转发打开后（trtc-llm-proxy.config.ts），腾讯云把每一轮发到这里：
//
//   1. 只认用户与助手的话；系统提示词、模型名、采样参数、工具等一律不取调用方的，由我们组装。
//   2. 用户说的每一句先遮盖再往外送；最新一句过输入检查，不过就不调模型。
//      历史里没过检查的旧话换成占位，模型看不到原话。
//   3. 向上游要**完整**回答（不流式），输出检查通过才交出去。
//   4. 任何一步失败都给一句现有的提示，让语音念出来 —— 腾讯云拿到 5xx 只会沉默，
//      现场没有人能解释为什么小青不说话。
//
// 念出来的每一个字都必须查过：模型的回答走 assertContentAllowed，固定句走 speakable。
// 所以这里没有「边生成边放」，也不该有。
//
// 日志：只有结果分类、耗时、会话标识的摘要和本进程累计次数。用户的话、模型的话、上游的报错
// 一个字都不进日志、不进库、不进错误信息。上游调用的用量由 llmFetchJson 照常计（无正文），
// 既有的「AI 账户不可用 / 连续失败」告警与内容拦截审计因此自动覆盖这条路。
// ============================================================================

import { createHash } from 'node:crypto'
import { HttpException, HttpStatus, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common'
import { withAiSafety } from '../ai/llm/ai-prompt-safety'
import { kioskChannelConstraint } from '../ai/llm/assistant-channel'
import { deepseekThinkingOff } from '../ai/llm/deepseek-thinking'
import {
  llmEmptyResponseError,
  llmEndpointNotAllowedError,
  llmExceptionCode,
  llmUnreachableError,
  llmUpstreamStatusError,
} from '../ai/llm/llm-failure'
import {
  AiContentBlockedError,
  assertContentAllowed,
  configuredForbiddenWords,
  contentModerationProvider,
  safeRefusalReply,
} from '../ai/llm/llm-guard'
import {
  LLM_BUSY_MESSAGE,
  LlmBusyError,
  LlmTimeoutError,
  llmFetchJson,
  llmRequestAbort,
  llmTimeoutMessage,
} from '../ai/llm/llm-http'
import type { AiRefusal } from '../ai/assistant-chat-availability'
import { AiEndpointNotAllowedError } from '../common/outbound/ai-endpoint-allowlist'
import { maskUserTextsForLlmText } from '../common/pii/llm-input-mask'
import { TRTC_LLM_PROXY_PREPARE_LIMIT_MS } from './trtc-llm-proxy.config'
import { TRTC_VOICE_UNAVAILABLE_MESSAGE } from './trtc-llm-safety'
import { spokenDigitsToArabic } from './trtc-spoken-digits'

/** 转发端点的完整路径。建会话时接在公网来源后面写进 LLMConfig。 */
export const TRTC_LLM_PROXY_PATH = '/api/v1/trtc/llm/chat/completions'

/** 计量与内容拦截记录用的功能名，与后台的数字人功能位同名。 */
const FEATURE = 'digital_human'
const TIMEOUT_CODE = 'TRTC_LLM_PROXY_TIMEOUT'

/** 历史里没过输入检查的旧话换成这一句。只给模型看，不显示也不念。 */
export const TRTC_LLM_HISTORY_PLACEHOLDER = '（这句话不在服务范围内，已略去）'

/** 只带最近这么多轮。建会话时给腾讯云的 History 是 5 轮，正常到不了；遮盖引擎一次最多 50 段。 */
const MAX_TURNS = 40

/** 一次回复的 token 上限。提示词要求 120 字以内，这里只防上游跑飞。 */
export const TRTC_LLM_MAX_TOKENS = 400

/** 中途暂停、额度用完时念出来的是这几个码自带的现有提示句；别的拒绝理由（缺凭证等）不念。 */
const SPEAKABLE_REFUSAL_CODES: ReadonlySet<string> = new Set(['AI_PAUSED', 'AI_BUDGET_EXHAUSTED', 'AI_BUDGET_UNAVAILABLE'])

export type TrtcLlmProxyOutcome =
  /** 上游回答通过输出检查。 */
  | 'passed'
  | 'input_blocked'
  | 'output_blocked'
  | 'timeout'
  /** 上游连不上、非 2xx、空回复、地址没核准、上游配置不对。 */
  | 'upstream_error'
  /** 我们自己这边没处理完：遮盖做不干净、开关或额度读不出来、任何意外。没有调上游，或结果没交出去。 */
  | 'internal_error'
  /** 在跑的已到上限，没有调上游。 */
  | 'busy'
  /** AI 暂停、当天额度到顶、数字人关掉、音视频没配齐，没有调上游。 */
  | 'refused'
  /** 请求里没有可用的用户话，没有调上游。 */
  | 'invalid'
  /** 腾讯云先断开（用户插话、挂断）。 */
  | 'aborted'

/** 我们自己去调的上游。由 trtc.service.ts 从「直连时给腾讯云的那一份」里取出，不另立配置。 */
export interface TrtcLlmUpstream {
  url: string
  apiKey: string
  model: string
  /** 数字人那一份提示词，与直连时下发的是同一段。 */
  systemPrompt: string
  /** 直连配置里写了才有；没写就不传，与直连一致。 */
  temperature?: number
  maxTokens: number
  /** 直连配置里的 ExtraBody（例如关闭思考）。不是调用方传来的。 */
  extraBody: Record<string, unknown>
}

export interface TrtcLlmProxyContext {
  /** 与能力表、建会话同一个判断。中途暂停或额度用完，下一句就不再调模型。 */
  refusal: AiRefusal | null
  /** 数字人那一套禁用词。 */
  forbiddenWords: readonly string[]
  /** 用到时才取：这一轮被拦下就用不着上游，上游配置坏了也不该盖住「AI 暂停中」那一句。 */
  upstream: () => TrtcLlmUpstream
  timeoutMs: number
}

export interface TrtcLlmProxyReply {
  outcome: TrtcLlmProxyOutcome
  /** 可以交给语音去念的文字，已经查过。 */
  text: string
}

interface Turn { role: 'user' | 'assistant'; content: string }

/** 会话标识只记摘要：任务号能用来停会话，不进日志。 */
function trtcSessionDigest(sessionId: string | undefined): string {
  const id = sessionId?.trim()
  return id ? createHash('sha256').update(id, 'utf8').digest('hex').slice(0, 12) : 'none'
}

/** OpenAI 的 content 可以是字符串，也可以是分段数组；只取文字段。 */
function contentText(content: unknown): string {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  return content
    .map((part: unknown) => {
      const item = part as { type?: unknown; text?: unknown } | null
      return item && item.type === 'text' && typeof item.text === 'string' ? item.text : ''
    })
    .join('')
}

/** 只取用户与助手的话。调用方带来的系统、开发者、工具消息和其它字段一律不取。 */
function readTurns(body: unknown): Turn[] {
  const messages = (body as { messages?: unknown } | null | undefined)?.messages
  if (!Array.isArray(messages)) return []
  const turns: Turn[] = []
  for (const message of messages as Array<{ role?: unknown; content?: unknown } | null>) {
    const role = message?.role
    if (role !== 'user' && role !== 'assistant') continue
    const content = contentText(message?.content)
    if (content.trim()) turns.push({ role, content })
  }
  return turns.slice(-MAX_TURNS)
}

/** 每一句用户的话都遮盖，编号跨句一致；称呼不遮，与小青文字对话同一档。念成汉字的长号码先换回数字再遮。 */
function maskTurns(turns: readonly Turn[]): Turn[] {
  const masked = maskUserTextsForLlmText(
    turns.filter((turn) => turn.role === 'user').map((turn) => spokenDigitsToArabic(turn.content)),
    FEATURE,
    { keepNames: true },
  )
  let next = 0
  return turns.map((turn) => (turn.role === 'user' ? { role: 'user', content: masked[next++] ?? '' } : turn))
}

/** 开关与额度要读 Redis 和库。它们卡住时，这一轮给失败句，不能跟着一起哑掉。 */
async function within<T>(work: Promise<T>, limitMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([
      work,
      new Promise<never>((_resolve, reject) => { timer = setTimeout(() => reject(new Error('TRTC_LLM_PROXY_PREPARE_SLOW')), limitMs) }),
    ])
  } finally {
    clearTimeout(timer)
  }
}

/** 失败归到哪一类。只看机器码，不看报错内容。 */
function failureOutcome(error: unknown): TrtcLlmProxyOutcome {
  if (llmRequestAbort.getStore()?.aborted) return 'aborted'
  const code = llmExceptionCode(error)
  if (code === TIMEOUT_CODE) return 'timeout'
  return code && code !== 'AI_INPUT_MASK_UNAVAILABLE' ? 'upstream_error' : 'internal_error'
}

@Injectable()
export class TrtcLlmProxyService {
  private readonly logger = new Logger(TrtcLlmProxyService.name)
  private readonly totals = new Map<TrtcLlmProxyOutcome, number>()

  /**
   * 处理一轮。除了「在跑的已到上限」抛 429，其余一律返回一段可以念的话，不抛错。
   * `prepare` 每一轮都重新执行：开关、额度、上游配置改了，下一句就生效。
   */
  async reply(body: unknown, sessionId: string | undefined, prepare: () => Promise<TrtcLlmProxyContext>): Promise<TrtcLlmProxyReply> {
    const startedAt = Date.now()
    let words: readonly string[] | undefined
    let outcome: TrtcLlmProxyOutcome = 'internal_error'
    try {
      const context = await within(prepare(), TRTC_LLM_PROXY_PREPARE_LIMIT_MS)
      words = context.forbiddenWords
      if (context.refusal) {
        outcome = 'refused'
        const text = SPEAKABLE_REFUSAL_CODES.has(context.refusal.code) ? context.refusal.message : TRTC_VOICE_UNAVAILABLE_MESSAGE
        return { outcome, text: this.speakable(text, words) }
      }
      const turns = readTurns(body)
      if (!turns.some((turn) => turn.role === 'user')) {
        outcome = 'invalid'
        return { outcome, text: this.speakable(TRTC_VOICE_UNAVAILABLE_MESSAGE, words) }
      }
      const text = await this.answer(turns, context)
      outcome = 'passed'
      return { outcome, text }
    } catch (error) {
      if (error instanceof AiContentBlockedError) {
        outcome = error.direction === 'input' ? 'input_blocked' : 'output_blocked'
        return { outcome, text: this.refusalText(words) }
      }
      if (error instanceof HttpException && error.getStatus() === HttpStatus.TOO_MANY_REQUESTS) {
        outcome = 'busy'
        throw error
      }
      outcome = failureOutcome(error)
      return { outcome, text: this.speakable(TRTC_VOICE_UNAVAILABLE_MESSAGE, words) }
    } finally {
      this.record(outcome, sessionId, Date.now() - startedAt)
    }
  }

  private async answer(turns: readonly Turn[], context: TrtcLlmProxyContext): Promise<string> {
    const words = context.forbiddenWords
    const masked = maskTurns(turns)
    const latest = masked.map((turn) => turn.role).lastIndexOf('user')
    // 与 llmFetchJson 同一口径：只拿最新一句判这一轮；旧话不再判一次，只是不许原样送出去。
    assertContentAllowed(masked[latest]!.content, 'input', words, { feature: FEATURE })
    const history = masked.map((turn, index) =>
      turn.role === 'user' && index !== latest && contentModerationProvider.inspectInput(turn.content, words)
        ? { role: turn.role, content: TRTC_LLM_HISTORY_PLACEHOLDER }
        : turn)
    const upstream = context.upstream()
    // 数字人那一份提示词，加上一体机渠道约束；公共安全句与语音版政策约束缺哪句补哪句，已有的不重复。
    const system = withAiSafety([upstream.systemPrompt, kioskChannelConstraint()].filter(Boolean).join('\n\n'), { policyVariant: 'voice' })
    const answer = await this.callUpstream(upstream, [{ role: 'system', content: system }, ...history], context.timeoutMs)
    assertContentAllowed(answer, 'output', words, { feature: FEATURE })
    return answer
  }

  private async callUpstream(
    upstream: TrtcLlmUpstream,
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
    timeoutMs: number,
  ): Promise<string> {
    let res: Awaited<ReturnType<typeof llmFetchJson>>
    try {
      res = await llmFetchJson(
        upstream.url,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${upstream.apiKey}` },
          body: JSON.stringify({
            ...upstream.extraBody,
            model: upstream.model,
            messages,
            stream: false,
            max_tokens: upstream.maxTokens,
            ...(upstream.temperature === undefined ? {} : { temperature: upstream.temperature }),
            ...deepseekThinkingOff(upstream.model),
          }),
        },
        { timeoutMs, contentModeration: { feature: FEATURE } },
      )
    } catch (error) {
      if (error instanceof AiContentBlockedError) throw error
      if (error instanceof AiEndpointNotAllowedError) throw llmEndpointNotAllowedError()
      // 与文字通道共用进程级闸门，满了立刻拒绝、不排队；这里回 429，让腾讯云知道是忙不是坏。
      if (error instanceof LlmBusyError) {
        throw new HttpException({ error: { code: 'AI_BUSY', message: LLM_BUSY_MESSAGE } }, HttpStatus.TOO_MANY_REQUESTS)
      }
      if (error instanceof LlmTimeoutError) {
        throw new ServiceUnavailableException({ error: { code: TIMEOUT_CODE, message: llmTimeoutMessage('AI 助手', error.timeoutMs) } })
      }
      throw llmUnreachableError('AI 模型')
    }
    if (!res.ok) throw llmUpstreamStatusError('AI 模型', res.status, res.data)
    const answer = (res.data as { choices?: Array<{ message?: { content?: unknown } }> } | null)?.choices?.[0]?.message?.content
    if (typeof answer !== 'string' || !answer.trim()) throw llmEmptyResponseError('AI 模型')
    return answer.trim()
  }

  /** 固定句也要查：管理员配的禁用词命中了它，就换成不含禁用词的拒答。 */
  private speakable(text: string, words: readonly string[] | undefined): string {
    return contentModerationProvider.inspectOutput(text, words) ? this.refusalText(words) : text
  }

  private refusalText(words: readonly string[] | undefined): string {
    return safeRefusalReply(configuredForbiddenWords(words))
  }

  private record(outcome: TrtcLlmProxyOutcome, sessionId: string | undefined, durationMs: number): void {
    const total = (this.totals.get(outcome) ?? 0) + 1
    this.totals.set(outcome, total)
    const line = `TRTC_LLM_PROXY result=${outcome} session=${trtcSessionDigest(sessionId)} durationMs=${durationMs} total=${total}`
    if (outcome === 'passed' || outcome === 'aborted') this.logger.log(line)
    else this.logger.warn(line)
  }
}
