import { createHmac, timingSafeEqual } from 'crypto'

/**
 * 文件签名 URL(HMAC-SHA256)。
 *
 * 合规要求(CLAUDE.md §11/§12):
 *   - 文件 URL 必须临时,默认 TTL 5 分钟
 *   - 签名密钥仅服务端持有(环境变量 FILE_SIGNING_SECRET)
 *   - 校验失败 / 过期返回 401,且不暴露区分原因(防探测)
 *
 * 签名规则:
 *   message = `${fileId}.${expiresAt}`         (毫秒时间戳)
 *   signature = hex(HMAC_SHA256(secret, message))
 *
 * URL 形如:
 *   /api/v1/files/<fileId>/content?expires=<ms>&sig=<hex>
 */

const DEFAULT_TTL_MS = 5 * 60 * 1000 // 5 分钟

/**
 * AI / 生成产物回给前端的内部打印链接（printFileUrl）有效期：30 分钟。
 * 与打印交接上下文、上传与图片转换的 30 分钟对齐——用户看完报告、改完参数再点打印，
 * 常常超过 5 分钟，默认值会让确认页报「打印链接已过期」（主执行窗口 9/29 提）。
 * 链接仍是一次签名、到点失效的内部 HMAC 地址，只给本人会话；下载地址不在此列（扫码带走的见下）。
 */
export const PRINT_ARTIFACT_URL_TTL_MS = 30 * 60 * 1000
/**
 * 「扫码带走」的下载地址最长有效 10 分钟（秒）：页面把下载地址画成二维码的，服务端一律按它封顶。
 * 经文件服务签发的，文件寿命或存储签名上限更短时取更短的。打印链接（printFileUrl）不在此列，仍是上面的 30 分钟。
 * 预览地址、简历导出、诊断报告导出小程序也在用，只封已验过终端身份的一体机请求（takeaway-ttl.ts）。
 * 哪些页面画这种二维码、对应哪个签发点，登记在一体机门禁 verify:ai-artifact-print-url-contract。
 */
export const TAKEAWAY_URL_MAX_TTL_SECONDS = 10 * 60
const REPORT_ABANDON_NAMESPACE = 'contract-report-abandon'

function getSecret(): string {
  const secret = process.env['FILE_SIGNING_SECRET']
  if (!secret || secret.length < 32) {
    throw new Error('FILE_SIGNING_SECRET environment variable must be set (≥ 32 chars)')
  }
  return secret
}

/** 生成签名 URL(返回 path + query,不含 host,host 由前端 / API_BASE_URL 拼)。 */
export function signFileUrl(
  fileId: string,
  ttlMs: number = DEFAULT_TTL_MS,
  notAfterMs?: number,
): { url: string; expiresAt: Date } {
  const expiresAtMs = resolveSignedExpiry(ttlMs, notAfterMs)
  const signature = fileSignatureIdentityHex(fileId, expiresAtMs)
  const url = `/api/v1/files/${fileId}/content?expires=${expiresAtMs}&sig=${signature}`
  return { url, expiresAt: new Date(expiresAtMs) }
}

function fileSignatureIdentityHex(fileId: string, expiresAtMs: number): string {
  return createHmac('sha256', getSecret()).update(`${fileId}.${expiresAtMs}`).digest('hex')
}

function hmacMatchesFileSignature(fileId: string, expiresAtMs: number, sig: string): boolean {
  const expected = fileSignatureIdentityHex(fileId, expiresAtMs)
  if (sig.length !== expected.length) return false
  try {
    return timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'))
  } catch {
    return false
  }
}

/**
 * 只核对 fileId 与 expires 的 HMAC，不看是否已过期。
 * 仅用于已通过支付会话或会员校验的历史打印任务回读 fileUrl 血缘。
 * 下载与新建任务仍必须走 verifyFileSignature，过期即失败。
 */
export function verifyFileSignatureIdentity(fileId: string, expires: string, sig: string): boolean {
  const expiresMs = Number(expires)
  if (!Number.isSafeInteger(expiresMs) || expiresMs <= 0) return false
  return hmacMatchesFileSignature(fileId, expiresMs, sig)
}

/**
 * 校验签名 URL 的参数。返回 true 表示有效且未过期。
 * 用 timingSafeEqual 防侧信道(虽然 hex string 比较的实际收益有限,但合规上必须)。
 */
export function verifyFileSignature(fileId: string, expires: string, sig: string): boolean {
  const expiresMs = Number(expires)
  if (!Number.isFinite(expiresMs) || expiresMs <= Date.now()) {
    return false
  }
  return hmacMatchesFileSignature(fileId, expiresMs, sig)
}

/**
 * 合同风险提示报告的最小放弃凭证。
 *
 * 该 token 只能由合同报告服务用于物理删除尚未进入 PrintTask 的报告；它不授权读取
 * 报告或合同任务，也不包含匿名合同 access token。格式为 `<expiresMs>.<hmac>`。
 */
export function signContractReportAbandonToken(
  fileId: string,
  ttlMs: number = DEFAULT_TTL_MS,
  notAfterMs?: number,
): { token: string; expiresAt: Date } {
  const expiresAtMs = resolveSignedExpiry(ttlMs, notAfterMs)
  const signature = createHmac('sha256', getSecret())
    .update(`${REPORT_ABANDON_NAMESPACE}.${fileId}.${expiresAtMs}`)
    .digest('hex')
  return { token: `${expiresAtMs}.${signature}`, expiresAt: new Date(expiresAtMs) }
}

function resolveSignedExpiry(ttlMs: number, notAfterMs?: number): number {
  const now = Date.now()
  if (!Number.isFinite(ttlMs) || ttlMs <= 0) {
    throw new Error('FILE_SIGNING_TTL_INVALID')
  }
  const ttlExpiry = now + ttlMs
  const expiresAtMs = notAfterMs === undefined ? ttlExpiry : Math.min(ttlExpiry, notAfterMs)
  if (!Number.isSafeInteger(expiresAtMs) || expiresAtMs <= now) {
    throw new Error('FILE_SIGNING_EXPIRY_INVALID')
  }
  return expiresAtMs
}

export function verifyContractReportAbandonToken(fileId: string, token: string): boolean {
  const separator = token.indexOf('.')
  if (separator < 1 || separator !== token.lastIndexOf('.')) return false
  const expires = token.slice(0, separator)
  const signature = token.slice(separator + 1)
  const expiresAtMs = Number(expires)
  if (!Number.isSafeInteger(expiresAtMs) || expiresAtMs <= Date.now()) return false
  const expected = createHmac('sha256', getSecret())
    .update(`${REPORT_ABANDON_NAMESPACE}.${fileId}.${expiresAtMs}`)
    .digest('hex')
  if (signature.length !== expected.length) return false
  try {
    return timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(expected, 'hex'))
  } catch {
    return false
  }
}

/**
 * 仅解析本系统 content URL 中的文件 ID，不验签、不访问存储。
 * 用于已持久化 PrintTask 的内部关联；新建任务仍必须调用 verifyFileSignature。
 */
export function parseContentFileId(fileUrl: string): string | null {
  try {
    const pathname = new URL(fileUrl, 'http://internal.local').pathname
    return pathname.match(/\/files\/([^/]+)\/content$/)?.[1] ?? null
  } catch {
    return null
  }
}

/**
 * 原始字节直传签名(本地后端 upload-intent 用)。
 *
 * COS 后端的 upload-intent 直接返回 COS 预签名 PUT URL;本地后端没有 COS,
 * 故返回一个指向 API 自身 `PUT /files/:id/raw` 的短期签名 URL,让"创建意图 →
 * 客户端直传 → complete"在 dev 与生产保持同一套前端流程。
 *
 * 与下载签名隔离 message 命名空间(前缀 'raw-upload.'),避免下载签名被复用为写入。
 */
export function signRawUploadUrl(fileId: string, ttlMs: number = DEFAULT_TTL_MS): { url: string; expiresAt: Date } {
  const expiresAtMs = Date.now() + ttlMs
  const message = `raw-upload.${fileId}.${expiresAtMs}`
  const signature = createHmac('sha256', getSecret()).update(message).digest('hex')
  const url = `/api/v1/files/${fileId}/raw?expires=${expiresAtMs}&sig=${signature}`
  return { url, expiresAt: new Date(expiresAtMs) }
}

/** 校验原始直传签名。 */
export function verifyRawUploadSignature(fileId: string, expires: string, sig: string): boolean {
  const expiresMs = Number(expires)
  if (!Number.isFinite(expiresMs) || expiresMs <= Date.now()) {
    return false
  }
  const message = `raw-upload.${fileId}.${expiresMs}`
  const expected = createHmac('sha256', getSecret()).update(message).digest('hex')
  if (sig.length !== expected.length) return false
  try {
    return timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'))
  } catch {
    return false
  }
}

/**
 * 解析并验签本系统内部 content URL（/files/:id/content?expires&sig）。
 * 返回 { fileId } 表示签名有效且未过期；null 表示格式非法/验签失败/已过期。
 * 供签章等"以 URL 为访问凭证"的内部文件变换端点使用；仅校验、不读取存储。
 * （print-conversion / print-jobs / print-page-count 各自的私有解析器收敛
 *   到本函数属独立重构任务，本次不动它们 —— 见 sign-stamp 设计 §九。）
 */
const INTERNAL_CONTENT_PATH = /^\/api\/v1\/files\/([^/]+)\/content$/

/**
 * 从已存 fileUrl 恢复历史 fileId。path 必须是 /api/v1/files/:id/content，host 可有可无。
 * HMAC 必须对得上，但允许原签名已经过期。伪签名返回 null。这不是下载授权。
 */
export function parseHistoricalSignedContentFileId(fileUrl: string): string | null {
  try {
    const parsed = new URL(fileUrl, 'http://internal.local')
    const match = INTERNAL_CONTENT_PATH.exec(parsed.pathname)
    const expires = parsed.searchParams.get('expires')
    const sig = parsed.searchParams.get('sig')
    if (!match?.[1] || !expires || !sig) return null
    const fileId = decodeURIComponent(match[1])
    if (parsed.pathname !== `/api/v1/files/${fileId}/content`) return null
    return verifyFileSignatureIdentity(fileId, expires, sig) ? fileId : null
  } catch {
    return null
  }
}

export function parseAndVerifySignedContentUrl(url: string): { fileId: string } | null {
  try {
    const parsed = new URL(url, 'http://internal.local')
    const match = parsed.pathname.match(/\/files\/([^/]+)\/content$/)
    const expires = parsed.searchParams.get('expires')
    const sig = parsed.searchParams.get('sig')
    if (!match || !expires || !sig) return null
    const fileId = match[1]!
    return verifyFileSignature(fileId, expires, sig) ? { fileId } : null
  } catch {
    return null
  }
}
