import { CanActivate, ExecutionContext, Injectable, Logger, NotFoundException, UnauthorizedException } from '@nestjs/common'
import type { Request } from 'express'
import { constantTimeEquals } from '../terminals/terminal-utils'
import { trtcLlmProxyEnabled, trtcLlmProxyKey } from './trtc-llm-proxy.config'

type DenyReason = 'missing' | 'not_bearer' | 'mismatch' | 'server_key_missing'

/**
 * 转发端点的鉴权：只认 TRTC_LLM_PROXY_KEY（建会话时写进 LLMConfig 的那一串，由腾讯云按 Bearer 带回来）。
 *
 * 没带、带错、服务端没配，回的都是同一个 401，不带细节。没配密钥时**一律拒绝**，不存在「没配就放行」。
 * 开关关着时这个端点本来就没有注册；这里再判一次，关掉后即使路由还在也当它不存在。
 */
@Injectable()
export class TrtcLlmProxyGuard implements CanActivate {
  private readonly logger = new Logger(TrtcLlmProxyGuard.name)
  private denied = 0

  canActivate(context: ExecutionContext): boolean {
    if (!trtcLlmProxyEnabled()) throw new NotFoundException()
    const authorization = context.switchToHttp().getRequest<Request>().headers.authorization
    const presented = bearerOf(authorization)
    const expected = trtcLlmProxyKey()
    if (!expected) this.deny('server_key_missing')
    if (!presented) this.deny(authorization ? 'not_bearer' : 'missing')
    if (!constantTimeEquals(presented, expected)) this.deny('mismatch')
    return true
  }

  /**
   * 401 在默认日志级别下看不见；腾讯云若没按 Bearer 带密钥，语音会一直不说话而日志里什么都没有。
   * 所以这里留一行：只有原因分类和累计次数，不记带来的值；第一次与每满 50 次各一行，被扫也刷不满。
   */
  private deny(reason: DenyReason): never {
    this.denied += 1
    if (this.denied === 1 || this.denied % 50 === 0) this.logger.warn(`TRTC_LLM_PROXY_DENIED reason=${reason} total=${this.denied}`)
    throw new UnauthorizedException()
  }
}

function bearerOf(authorization: string | undefined): string {
  return /^Bearer (\S+)$/iu.exec(authorization ?? '')?.[1] ?? ''
}
