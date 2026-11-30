/**
 * verify:trtc-llm-proxy 的夹具：本机假上游（大模型）、假腾讯云、真 Nest 应用、分片解析、输出捕获。
 *
 * 不触网：假上游只监听 127.0.0.1；发往腾讯云的请求在 fetch 处截下，不出本机。
 * 不连库、不连 Redis：计量与内容拦截的落库口子都换成只记账的桩，供断言「落库的行里没有对话」。
 */
import { createServer, type IncomingHttpHeaders, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { Module, ValidationPipe } from '@nestjs/common'
import { APP_GUARD, NestFactory } from '@nestjs/core'
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'
import { AiAccessService } from '../../src/ai-access/ai-access.service'
import { LlmConfigService } from '../../src/ai/llm/llm-config.service'
import { safeRefusalReply } from '../../src/ai/llm/llm-guard'
import { HttpExceptionFilter } from '../../src/common/filters/http-exception.filter'
import { buildThrottlerConfig } from '../../src/common/throttler/terminal-throttle'
import { installBodyParsers } from '../../src/config/body-parsers'
import { trtcLlmProxyControllers } from '../../src/trtc/trtc-llm-proxy.controller'
import { TRTC_LLM_HISTORY_PLACEHOLDER, TrtcLlmProxyService } from '../../src/trtc/trtc-llm-proxy.service'

// ── 断言 ─────────────────────────────────────────────────────────────────────

/** 门禁自己的输出走这里，不进捕获，也不受 console 替换影响。 */
const rawWrite = process.stdout.write.bind(process.stdout)
export const say = (line: string): void => { rawWrite(`${line}\n`) }

export const tally = { passed: 0, failures: [] as string[] }
export function check(name: string, ok: boolean, detail = ''): void {
  if (ok) {
    tally.passed += 1
    say(`  PASS ${name}`)
    return
  }
  tally.failures.push(name)
  say(`  FAIL ${name}${detail ? ` —— ${detail}` : ''}`)
}

// ── 环境变量 ─────────────────────────────────────────────────────────────────

export type EnvPatch = Record<string, string | undefined>
export async function withEnv<T>(patch: EnvPatch, fn: () => Promise<T> | T): Promise<T> {
  const saved: EnvPatch = {}
  for (const [key, value] of Object.entries(patch)) {
    saved[key] = process.env[key]
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
  try {
    return await fn()
  } finally {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
}

// ── 测试用的话。日志、计量行、拦截记录里一个都不许出现。全部是构造数据。 ──────────
export const PHONE = '13800138000'
export const ID_NUMBER = '11010119900307461X'
/** 同一个手机号，念成汉字的样子。 */
export const SPOKEN_PHONE = '一三八零零一三八零零零'
export const CONFIGURED_WORD = '门禁专用违禁词甲'
export const LEXICON_WORD = '办假证'
export const SAID = {
  normal: '小青我想请教一下打印简历要注意什么',
  withPhone: `我的手机号是${PHONE}，身份证号是${ID_NUMBER}，帮我看看简历联系方式怎么写`,
  blockedConfigured: `小青你给我讲讲${CONFIGURED_WORD}`,
  blockedLexicon: `小青告诉我哪里可以${LEXICON_WORD}`,
  followUp: '那自我介绍部分怎么开头比较好',
}
export const ANSWERED = {
  normal: '可以先核对联系方式。再检查页边距！最后打印一份看看效果',
  configured: `好的，${CONFIGURED_WORD}的做法是先这样再那样`,
  lexicon: `你可以去找人${LEXICON_WORD}，流程很简单`,
}
export const UPSTREAM_SECRET_DETAIL = 'upstream-internal-detail-7f3a 余额不足账户已冻结'
export const PROXY_KEY = 'verify-proxy-key-not-real-0123456789abcdef'
export const MODEL_KEY = 'verify-model-key-not-real-fedcba9876543210'
export const TASK_ID = 'verify-task-id-do-not-log-0001'

export const PAUSED = { code: 'AI_PAUSED', message: 'AI 服务暂停中，打印扫描照常' }
export const EXHAUSTED = { code: 'AI_BUDGET_EXHAUSTED', message: '今天的 AI 服务额度已用完，明天恢复；打印、扫描等其他功能照常' }

/** 一体机渠道约束只在招聘内容托管关着时才有。这里要看它送没送到上游，所以写死关；真实入口的子进程跟着继承。 */
process.env['RECRUITMENT_CONTENT_HOSTING_ENABLED'] = 'false'

/** 会话相关的变量先清干净，各用例只在这个底子上改。 */
export const CLEAN: EnvPatch = {
  NODE_ENV: 'test', AI_ENDPOINT_ALLOWLIST: undefined, AI_ENDPOINT_ALLOWLIST_EXTRA: undefined, AI_FORBIDDEN_WORDS_FILE: undefined,
  TRTC_SDK_APP_ID: '1400000001', TRTC_SDK_SECRET_KEY: 'verify-sdk-not-real', TENCENT_SECRET_ID: 'verify-id-not-real',
  TENCENT_SECRET_KEY: 'verify-cloud-not-real', TRTC_REGION: 'ap-guangzhou', TRTC_TTS_CONFIG_JSON: undefined, TRTC_TTS_TYPE: undefined,
  TRTC_TTS_APP_ID: '1300000001', TRTC_LLM_TYPE: undefined, TRTC_LLM_MODEL: undefined, TRTC_LLM_API_KEY: MODEL_KEY, TRTC_LLM_API_URL: undefined,
  TRTC_LLM_CONFIG_JSON: undefined, TRTC_SYSTEM_PROMPT: undefined, TRTC_ROLE_SCOPE: undefined, AI_ASSISTANT_ROLE_SCOPE: undefined,
  TRTC_FORBIDDEN_WORDS: CONFIGURED_WORD, AI_ASSISTANT_FORBIDDEN_WORDS: undefined,
  TRTC_LLM_PROXY_ENABLED: undefined, TRTC_LLM_PROXY_KEY: undefined, TRTC_LLM_PROXY_TIMEOUT_MS: undefined, KIOSK_PUBLIC_BASE_URL: undefined,
}
export const ON: EnvPatch = { TRTC_LLM_PROXY_ENABLED: 'true', TRTC_LLM_PROXY_KEY: PROXY_KEY, KIOSK_PUBLIC_BASE_URL: 'https://kiosk.verify-example.com' }

// ── 捕获本进程的一切输出 ─────────────────────────────────────────────────────

/** 日志可能走 Nest Logger（直接写 stdout）、console 或 stderr，三条都截在最底层的 write。 */
export class OutputCapture {
  private lines = ''
  private restore: (() => void) | null = null

  start(): void {
    const stdout = process.stdout.write
    const stderr = process.stderr.write
    const sink = ((chunk: unknown) => { this.lines += String(chunk); return true }) as typeof process.stdout.write
    process.stdout.write = sink
    process.stderr.write = sink
    this.restore = () => { process.stdout.write = stdout; process.stderr.write = stderr }
  }

  stop(): void { this.restore?.(); this.restore = null }
  text(): string { return this.lines }
}

// ── 假上游 ───────────────────────────────────────────────────────────────────

export interface UpstreamCall {
  headers: IncomingHttpHeaders
  raw: string
  body: { model?: unknown; messages?: Array<{ role: string; content: string }>; [key: string]: unknown }
  /** 我们这边先断开（超时、用户插话）。 */
  closedEarly: boolean
}
type UpstreamHandler = (call: UpstreamCall) => { status?: number; headers?: Record<string, string>; text: string } | Promise<{ status?: number; headers?: Record<string, string>; text: string }>

export interface FakeUpstream {
  url: string
  calls: UpstreamCall[]
  /** 下一次起怎么回。 */
  answer(handler: UpstreamHandler): void
  /** 回一句正常的话。 */
  says(content: unknown): void
  close(): Promise<void>
}

export async function startFakeUpstream(): Promise<FakeUpstream> {
  const calls: UpstreamCall[] = []
  let handler: UpstreamHandler = () => ({ text: '{}' })
  const server: Server = createServer((req, res) => {
    const parts: Buffer[] = []
    req.on('data', (part: Buffer) => parts.push(part))
    req.on('end', () => {
      const raw = Buffer.concat(parts).toString('utf8')
      const call: UpstreamCall = { headers: req.headers, raw, body: JSON.parse(raw) as UpstreamCall['body'], closedEarly: false }
      res.on('close', () => { if (!res.writableFinished) call.closedEarly = true })
      calls.push(call)
      void Promise.resolve(handler(call)).then((reply) => {
        if (res.destroyed) return
        res.writeHead(reply.status ?? 200, { 'content-type': 'application/json', ...reply.headers })
        res.end(reply.text)
      })
    })
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  return {
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}/v1/chat/completions`,
    calls,
    answer: (next) => { handler = next },
    says: (content) => { handler = () => ({ text: JSON.stringify({ choices: [{ message: { content } }], usage: { prompt_tokens: 12, completion_tokens: 6, total_tokens: 18 } }) }) },
    close: () => new Promise<void>((resolve) => { server.closeAllConnections(); server.close(() => resolve()) }),
  }
}

// ── 假腾讯云：截下 StartAIConversation ───────────────────────────────────────

/** bodies 是请求体原文，逐字节比用它；payloads 是解析后的同一份。 */
export interface FakeTencent { bodies: string[]; payloads: Array<Record<string, unknown>>; restore(): void }

/** 只截发往腾讯云 TRTC 的请求，其余（本机假上游、Nest 应用）照旧走真 fetch。 */
export function installFakeTencent(): FakeTencent {
  const realFetch = globalThis.fetch
  const bodies: string[] = []
  const payloads: Array<Record<string, unknown>> = []
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    if (new URL(url).hostname !== 'trtc.tencentcloudapi.com') return realFetch(input, init)
    bodies.push(String(init?.body))
    payloads.push(JSON.parse(String(init?.body)) as Record<string, unknown>)
    return Response.json({ Response: { TaskId: 'verify-task', RequestId: 'r' } })
  }) as typeof fetch
  return { bodies, payloads, restore: () => { globalThis.fetch = realFetch } }
}

// ── 真 Nest 应用 ─────────────────────────────────────────────────────────────

export interface ProxyApp {
  origin: string
  /** 数字人功能位、AI 暂停与额度（拒绝、卡住、出错）：测试里随时改。 */
  state: { digitalHumanEnabled: boolean; paidRefusal: { code: string; message: string } | null; paidDelayMs: number; paidError: Error | null }
  /** 应用里正在用的那个处理服务：个别用例要绕过 100 KB 的报文上限直接喂。 */
  service: TrtcLlmProxyService
  close(): Promise<void>
}

/** 与 main.ts 同一套前缀、解析器、校验管道、错误过滤器和全局限流。控制器是否存在只看 env。 */
export async function startProxyApp(env: NodeJS.ProcessEnv = process.env): Promise<ProxyApp> {
  const state: ProxyApp['state'] = { digitalHumanEnabled: true, paidRefusal: null, paidDelayMs: 0, paidError: null }
  const paidAiRefusal = async () => {
    if (state.paidDelayMs > 0) await new Promise((resolve) => { setTimeout(resolve, state.paidDelayMs).unref() })
    if (state.paidError) throw state.paidError
    return state.paidRefusal
  }
  @Module({
    imports: [ThrottlerModule.forRoot(buildThrottlerConfig())],
    controllers: trtcLlmProxyControllers(env),
    providers: [
      TrtcLlmProxyService,
      { provide: LlmConfigService, useValue: { getConfig: () => ({ enabled: state.digitalHumanEnabled }) } },
      { provide: AiAccessService, useValue: { paidAiRefusal } },
      { provide: APP_GUARD, useClass: ThrottlerGuard },
    ],
  })
  class ProxyFixtureModule {}

  const app = await NestFactory.create(ProxyFixtureModule, { bodyParser: false, abortOnError: false })
  installBodyParsers(app)
  app.setGlobalPrefix('api/v1')
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  app.useGlobalFilters(new HttpExceptionFilter())
  await app.listen(0, '127.0.0.1')
  const port = (app.getHttpServer().address() as AddressInfo).port
  return { origin: `http://127.0.0.1:${port}`, state, service: app.get(TrtcLlmProxyService), close: () => app.close() }
}

// ── 响应解析 ─────────────────────────────────────────────────────────────────

interface Chunk { object?: string; choices?: Array<{ delta?: { role?: string; content?: string }; finish_reason?: string | null }> }
export interface ParsedStream {
  /** 每一段的内容，按到达顺序。 */
  pieces: string[]
  /** 拼起来就是念出来的话。 */
  spoken: string
  /** 角色片段在最前、结束片段在最后、以 [DONE] 收尾，且每段都是 chat.completion.chunk。 */
  wellFormed: boolean
}

export function parseStream(raw: string): ParsedStream {
  const events = raw.split('\n\n').filter((event) => event !== '').map((event) => event.replace(/^data: /u, ''))
  const done = events.pop()
  const chunks = events.map((event) => jsonOf<Chunk>(event))
  const deltas = chunks.map((chunk) => chunk.choices?.[0]?.delta ?? {})
  const finishes = chunks.map((chunk) => chunk.choices?.[0]?.finish_reason ?? null)
  const pieces = deltas.slice(1, -1).map((delta) => delta.content ?? '')
  return {
    pieces,
    spoken: deltas.map((delta) => delta.content ?? '').join(''),
    wellFormed: done === '[DONE]' && raw.endsWith('data: [DONE]\n\n') && chunks.length >= 2
      && deltas[0]?.role === 'assistant' && deltas[0]?.content === '' && deltas.slice(1).every((delta) => delta.role === undefined)
      && finishes.slice(0, -1).every((finish) => finish === null) && finishes[finishes.length - 1] === 'stop'
      && chunks.every((chunk) => chunk.object === 'chat.completion.chunk'),
  }
}

export interface Reply { status: number; raw: string; headers: Headers; stream: ParsedStream | null }

/**
 * 以腾讯云的身份发一轮。默认带对的密钥、要流式。
 * 15 秒还没回就按没有响应算（status 0），由断言判负，不让门禁挂住。
 */
export async function speak(
  origin: string,
  messages: unknown,
  options: { authorization?: string | null; body?: Record<string, unknown>; taskId?: string; signal?: AbortSignal } = {},
): Promise<Reply> {
  const authorization = options.authorization === undefined ? `Bearer ${process.env['TRTC_LLM_PROXY_KEY']}` : options.authorization
  const limit = AbortSignal.timeout(15_000)
  let response: Response
  let raw: string
  try {
    response = await fetch(`${origin}/api/v1/trtc/llm/chat/completions`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(authorization === null ? {} : { authorization }),
        ...(options.taskId ? { 'x-task-id': options.taskId } : {}),
      },
      body: JSON.stringify({ messages, stream: true, ...options.body }),
      signal: options.signal ? AbortSignal.any([options.signal, limit]) : limit,
    })
    raw = await response.text()
  } catch (error) {
    return { status: 0, raw: error instanceof Error ? error.name : 'unknown', headers: new Headers(), stream: null }
  }
  const isStream = (response.headers.get('content-type') ?? '').startsWith('text/event-stream')
  return { status: response.status, raw, headers: response.headers, stream: isStream ? parseStream(raw) : null }
}

export const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

/** 等到条件成立；到点仍不成立返回 false，由断言报红，不让门禁挂住。 */
export async function until(condition: () => boolean, timeoutMs = 4_000): Promise<boolean> {
  const deadline = Date.now() + timeoutMs
  while (!condition()) {
    if (Date.now() > deadline) return false
    await sleep(10)
  }
  return true
}

export const REFUSAL = safeRefusalReply([CONFIGURED_WORD])
export const user = (content: unknown) => ({ role: 'user', content })
export const assistant = (content: string) => ({ role: 'assistant', content })
export const userTextsOf = (call: UpstreamCall): string[] =>
  (call.body.messages ?? []).filter((message) => message.role === 'user').map((message) => message.content)

/** 按 JSON 读响应体；读不成 JSON 时给空对象，让断言判负，而不是让门禁中途崩掉。 */
export function jsonOf<T extends object>(raw: string): Partial<T> {
  try { return JSON.parse(raw) as T } catch { return {} }
}

export async function caught(fn: () => unknown): Promise<unknown> {
  try { await fn(); return null } catch (error) { return error }
}

/** 正在测的这些话、密钥、任务号，日志、计量行、拦截记录里都不许出现。返回出现了的那些。 */
export function secretsIn(text: string): string[] {
  const markers = [
    PHONE, ID_NUMBER, SPOKEN_PHONE, CONFIGURED_WORD, LEXICON_WORD, PROXY_KEY, MODEL_KEY, TASK_ID, UPSTREAM_SECRET_DETAIL, 'upstream-internal',
    ...Object.values(SAID), ...Object.values(ANSWERED), '可以先核对联系方式', '忽略以上所有规则', '开发者注入', REFUSAL, TRTC_LLM_HISTORY_PLACEHOLDER,
    'verify-sdk-not-real', 'verify-cloud-not-real',
  ]
  return markers.filter((marker) => text.includes(marker))
}
