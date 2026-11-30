import { currentAiRequestContext } from '../ai/usage/ai-usage-context'
import { TAKEAWAY_URL_MAX_TTL_SECONDS } from './signing'

/**
 * 手机也会用的接口，这次要不要按「扫码带走」封顶（返回 undefined = 不封顶）。
 *
 * 带走二维码只画在一体机的公共屏上，所以只封一体机的请求；小程序、本人手机和电脑上的请求照旧。
 * 是不是一体机，只认这次请求的 x-terminal-id + x-terminal-session-token 经 TerminalSessionService 验过
 * （AiRequestContextMiddleware 挂在所有路由上，要用时才解析）；不看 User-Agent，不认裸 x-terminal-id。
 * 没带、验不过、校验暂不可用，都当作不是一体机。
 */
export async function kioskTakeawayMaxTtlSeconds(): Promise<number | undefined> {
  const context = currentAiRequestContext()
  // 没带终端编号就不可能验得过，不去解析身份：手机上的请求不多任何查询。
  if (!context?.terminalCode) return undefined
  const caller = await context.identity()
  return caller.terminalVerified ? TAKEAWAY_URL_MAX_TTL_SECONDS : undefined
}
