import { Body, Controller, Headers, HttpCode, HttpStatus, Post, Req, Res, UseGuards, type Type } from '@nestjs/common'
import type { Request, Response } from 'express'
import { AiAccessService } from '../ai-access/ai-access.service'
import { AiUseExempt } from '../ai-access/ai-access.decorator'
import { httpAbortSignal } from '../ai/ai-request-guard'
import { LlmConfigService } from '../ai/llm/llm-config.service'
import { llmRequestAbort } from '../ai/llm/llm-http'
import { IpScopedThrottle } from '../common/throttler/terminal-throttle'
import { digitalHumanVerdict } from './digital-human-availability'
import { trtcLlmProxyEnabled, trtcLlmProxyStartupError, trtcLlmProxyTimeoutMs } from './trtc-llm-proxy.config'
import { TrtcLlmProxyGuard } from './trtc-llm-proxy.guard'
import { TrtcLlmProxyService, type TrtcLlmProxyContext } from './trtc-llm-proxy.service'
import { sendChatCompletion, wantsStream } from './trtc-llm-proxy.stream'
import { readTrtcPromptConfig, resolveTrtcLlmUpstream } from './trtc.service'

/**
 * 供腾讯云服务器调用的转发端点，OpenAI 兼容。完整路径是 TRTC_LLM_PROXY_PATH（门禁拿它打真路由，两边对不上就红）。
 *
 * 默认不注册（见 trtcLlmProxyControllers）。一体机与小程序不调它。
 * 请求体只按 trtc-llm-proxy.service.ts 的口径取用户与助手的话，其它字段一律不取，
 * 所以这里不套 DTO：腾讯云多带什么字段都不该让一句话变成 400。
 */
@Controller('trtc/llm/chat')
export class TrtcLlmProxyController {
  // 开关与额度的判断不许静默缺席，所以这两项不标 @Optional：装配不到就起不来。
  constructor(
    private readonly proxy: TrtcLlmProxyService,
    private readonly llmConfig: LlmConfigService,
    private readonly aiAccess: AiAccessService,
  ) {}

  @AiUseExempt('腾讯云服务器逐句调用，带不了会员登录与声明；AI 暂停、当天额度、数字人开关由端点自己判，拦下时把现有提示句交给语音念出来')
  @IpScopedThrottle(600, '调用方是腾讯云的服务器，没有终端和会话可以区分；先过密钥，再由全局并发闸门封顶')
  @UseGuards(TrtcLlmProxyGuard)
  @Post('completions')
  @HttpCode(HttpStatus.OK)
  async chatCompletions(
    @Body() body: unknown,
    @Headers('x-task-id') taskId: string | undefined,
    @Req() req: Request,
    @Res() res: Response,
  ): Promise<void> {
    const signal = httpAbortSignal(req)
    const reply = await llmRequestAbort.run(signal, () => this.proxy.reply(body, taskId, () => this.context()))
    // 用户插话或挂断，腾讯云已经断开：没有人在听，不再写。
    if (signal.aborted) return
    sendChatCompletion(res, reply.text, wantsStream(body))
  }

  private async context(): Promise<TrtcLlmProxyContext> {
    const { refusal } = await digitalHumanVerdict(this.aiAccess, this.llmConfig)
    return {
      refusal,
      forbiddenWords: readTrtcPromptConfig().forbiddenWords,
      upstream: () => resolveTrtcLlmUpstream(),
      timeoutMs: trtcLlmProxyTimeoutMs(),
    }
  }
}

/**
 * 模块装配用：关着返回空数组，端点不存在（404）；开着但没配齐直接抛，进程起不来（任何环境）。
 */
export function trtcLlmProxyControllers(env: NodeJS.ProcessEnv = process.env): Array<Type<unknown>> {
  if (!trtcLlmProxyEnabled(env)) return []
  const error = trtcLlmProxyStartupError(env)
  if (error) throw error
  return [TrtcLlmProxyController]
}
