/**
 * 「扫码带走」有效期的判据，几条门禁共用。
 *
 * 规格：下载地址最长 10 分钟，也不能短到来不及扫（另守下限 9 分钟，文件寿命远长于此时）；
 * 不封顶的（小程序与本人手机上的请求）照旧约 30 分钟，minutes 传 30；
 * 回包里的到期时刻就是地址自己的到期时刻（页面倒计时照它走）；
 * 打印链接（printFileUrl）是另一条，仍是 30 分钟。
 *
 * 数字照规格写死，不引用生产代码里的常量。
 */
const MINUTE_MS = 60_000
export const TAKEAWAY_SPEC_SECONDS = 600

/** 地址自己带的到期时刻（毫秒）：本地是 expires 参数，对象存储是 q-sign-time 的后半段（秒）。 */
export function urlExpiresAtMs(url: string): number {
  const params = new URL(url, 'http://local.test').searchParams
  const expires = params.get('expires')
  if (expires) return Number(expires)
  const signTime = params.get('q-sign-time')?.split(';')[1]
  return signTime ? Number(signTime) * 1000 : Number.NaN
}

/** 合格返回 null，不合格返回原因。now 必须在拿到回包之后取。 */
export function takeawayTtlProblem(
  result: { signedUrl: string; expiresAt: string; printFileUrl?: string | null },
  now = Date.now(),
  minutes = 10,
): string | null {
  const answered = Date.parse(result.expiresAt) - now
  if (!(answered > (minutes - 1) * MINUTE_MS && answered <= minutes * MINUTE_MS)) return `下载地址应约 ${minutes} 分钟，实际 ${Math.round(answered / 1000)} 秒`
  // 对象存储的签名时间按秒取整并回拨 1 秒，允许地址比回包早到期 2.5 秒以内；不许更晚。
  const drift = Date.parse(result.expiresAt) - urlExpiresAtMs(result.signedUrl)
  if (!(drift >= 0 && drift <= 2_500)) return `回包到期时刻与地址自己的到期时刻不一致，差 ${drift} 毫秒`
  if (result.printFileUrl) {
    const print = urlExpiresAtMs(result.printFileUrl) - now
    if (!(print > 29 * MINUTE_MS && print <= 30 * MINUTE_MS)) return `打印链接应约 30 分钟，实际 ${Math.round(print / 1000)} 秒`
  }
  return null
}
