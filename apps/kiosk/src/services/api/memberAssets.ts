// ============================================================
// 会员个人资产中心 API（Phase C-2B，只读）
//
// 调用真实后端 /api/v1/me/*（受 EndUserAuthGuard 保护，需会员 token）。
// - token 由调用方显式传入（来自 AuthContext 内存态 getToken()），不从任何存储读取。
// - 后端响应 envelope：{ success, data }，call<T> 解包后返回 T。
// - 这些接口只对登录会员有意义；mock 模式（无真实会员会话）直接返回空列表，避免无效请求。
// - 文件下载/预览不在列表里直接拿 URL：列表给 downloadUrlPath/previewUrlPath，
//   用户操作时再凭本人 token 换取 TTL 受控的短期签名 URL（fetchAccessUrl）。
// ============================================================

import type {
  MemberAssetPage,
  MemberResumeItem,
  MemberDocumentItem,
  MemberDeletedDocumentItem,
  MemberAiRecordItem,
  MemberAiRecordPage,
  FileAccessUrlResponse,
  FileRetentionUpdateResponse,
  FileRetentionUpdateRequest,
} from '@ai-job-print/shared'
import { FILE_RETENTION_CONSENT_VERSION } from '@ai-job-print/shared'
import { isMemberSessionInvalidError, notifyMemberSessionExpired } from '../auth/memberSessionEvents'
import { terminalAttributedFetch } from '../terminalAuth'
import { API_BASE_URL, API_MODE } from './client'

export class MemberAssetsApiError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status: number,
  ) {
    super(message)
    this.name = 'MemberAssetsApiError'
  }
}

interface Envelope<T> {
  success: boolean
  data: T
}

async function call<T>(
  path: string,
  token: string,
  method: 'GET' | 'DELETE' | 'PATCH' = 'GET',
  body?: unknown,
  send: (input: string, init: RequestInit) => Promise<Response> = fetch,
): Promise<T> {
  let res: Response
  try {
    const headers: Record<string, string> = { Accept: 'application/json', Authorization: `Bearer ${token}` }
    if (body !== undefined) headers['Content-Type'] = 'application/json'
    res = await send(`${API_BASE_URL}${path}`, {
      method,
      headers,
      credentials: 'include',
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    })
  } catch {
    throw new MemberAssetsApiError('NETWORK_ERROR', '网络连接失败，请稍后重试', 0)
  }
  if (!res.ok) {
    let code = 'UNKNOWN_ERROR'
    let message = `请求失败（${res.status}）`
    try {
      const body = (await res.json()) as { error?: { code?: string; message?: string } }
      code = body.error?.code ?? code
      message = body.error?.message ?? message
    } catch { /* keep defaults */ }
    if (isMemberSessionInvalidError(res.status, code, true)) notifyMemberSessionExpired(token)
    throw new MemberAssetsApiError(code, message, res.status)
  }
  const json = (await res.json()) as Envelope<T>
  return json.data
}

/** 分页查询参数（C-2D 游标分页；pageSize 服务端封顶 50）。 */
export interface MemberPageOpts {
  cursor?: string | null
  pageSize?: number
}

const EMPTY_PAGE = { items: [], nextCursor: null, total: 0 }

/**
 * 把服务端返回收敛成真实的分页形状。
 *
 * `call<MemberAssetPage<T>>` 只是**断言**类型，不校验：服务端漏 `total`（或返回裸数组）时，
 * 页面会把它直接渲染出去——「当前显示最近 3 / undefined 条」。2026-09-06 全路由扫描
 * 在 /activities 上抓到过同型缺陷（「共 undefined 个活动」），这里是同一类，一并收。
 *
 * total 缺失时退回条目数，而不是显示 0 —— 0 会被读成「一条都没有」，
 * 而此刻列表里明明有内容。
 */
function normalizePage<T>(raw: unknown): MemberAssetPage<T> {
  const body = (raw ?? {}) as { items?: unknown; total?: unknown; nextCursor?: unknown }
  const items = Array.isArray(body.items) ? (body.items as T[]) : []
  const total = typeof body.total === 'number' && Number.isFinite(body.total) ? body.total : items.length
  const nextCursor = typeof body.nextCursor === 'string' && body.nextCursor.length > 0 ? body.nextCursor : null
  return { items, total, nextCursor }
}

function pageQuery(opts?: MemberPageOpts): string {
  const params = new URLSearchParams()
  if (opts?.cursor) params.set('cursor', opts.cursor)
  if (opts?.pageSize) params.set('pageSize', String(opts.pageSize))
  const q = params.toString()
  return q ? `?${q}` : ''
}

/** 我的简历（本人，仅元数据；含上传诊断 parse 与 AI 生成 generate）。未登录 / mock 模式返回空页。 */
export function getMyResumes(
  token: string | null | undefined,
  opts?: MemberPageOpts,
): Promise<MemberAssetPage<MemberResumeItem>> {
  if (API_MODE !== 'http' || !token) return Promise.resolve(EMPTY_PAGE)
  return call<unknown>(`/me/resumes${pageQuery(opts)}`, token).then(normalizePage<MemberResumeItem>)
}

/** 我的文档（本人，仅元数据 + 临时访问端点路径）。未登录 / mock 模式返回空页。 */
export function getMyDocuments(
  token: string | null | undefined,
  opts?: MemberPageOpts,
): Promise<MemberAssetPage<MemberDocumentItem>> {
  if (API_MODE !== 'http' || !token) return Promise.resolve(EMPTY_PAGE)
  return call<unknown>(`/me/documents${pageQuery(opts)}`, token).then(normalizePage<MemberDocumentItem>)
}

/**
 * 本人已删除文件记录。只读 tombstone 元数据，无下载 URL。
 * 未登录 / mock 模式返回空页，不编造删除记录。
 */
export function getMyDeletedDocuments(
  token: string | null | undefined,
  opts?: MemberPageOpts,
): Promise<MemberAssetPage<MemberDeletedDocumentItem>> {
  if (API_MODE !== 'http' || !token) return Promise.resolve(EMPTY_PAGE)
  return call<MemberAssetPage<MemberDeletedDocumentItem>>(`/me/documents/deleted${pageQuery(opts)}`, token)
}

/** qa 游标是兼容扩展；旧接口缺少它时明确停止，避免反复追加第一页。 */
export interface AiRecordsPage extends MemberAiRecordPage {
  qaNextCursor: string | null
  qaTotal: number
}

/** AI 服务记录与小青作业分别分页。 */
export function getMyAiRecords(
  token: string | null | undefined,
  opts?: MemberPageOpts & { qaCursor?: string },
): Promise<AiRecordsPage> {
  if (API_MODE !== 'http' || !token) return Promise.resolve({ ...EMPTY_PAGE, qaRecords: [], qaNextCursor: null, qaTotal: 0 })
  const query = new URLSearchParams(pageQuery(opts).slice(1))
  if (opts?.qaCursor) query.set('qaCursor', opts.qaCursor)
  return call<Partial<AiRecordsPage>>(`/me/ai-records?${query}`, token).then((raw) => ({
    ...normalizePage<MemberAiRecordItem>(raw),
    qaRecords: Array.isArray(raw.qaRecords) ? raw.qaRecords : [],
    qaNextCursor: raw.qaNextCursor ?? null,
    qaTotal: raw.qaTotal ?? raw.qaRecords?.length ?? 0,
  }))
}

/**
 * 删除本人一条 AI 记录（C-2D，硬删；parse 行级联删同任务 optimize 行，服务端审计留痕）。
 * 删他人 / 不存在后端统一 404。
 */
export function deleteMyAiRecord(
  token: string,
  recordId: string,
): Promise<{ deleted: true; deletedCount: number }> {
  return call(`/me/ai-records/${encodeURIComponent(recordId)}`, token, 'DELETE')
}

export function deleteMyResume(token: string, recordId: string): Promise<{ deleted: true; deletedCount: number }> {
  return call(`/me/resumes/${encodeURIComponent(recordId)}`, token, 'DELETE')
}

export function deleteMyQaRecord(token: string, artifactId: string): Promise<{ deleted: true }> {
  return call(`/me/qa-records/${encodeURIComponent(artifactId)}`, token, 'DELETE')
}

/**
 * 删除本人一份文档（C-2D）：走既有 /files/:id 删除端点——对象存储物理删除 +
 * DB 行软删保留删除日志（CLAUDE.md §11），归属校验与审计在服务端。
 */
export function deleteMyDocument(token: string, fileId: string): Promise<unknown> {
  return call(`/files/${encodeURIComponent(fileId)}?reason=${encodeURIComponent('member self delete')}`, token, 'DELETE')
}

/** 修改本人文档保存期限。6 个月 / 长期保存的 consentVersion 在 adapter 内部收敛。 */
export function updateMyDocumentRetention(
  token: string | null | undefined,
  fileId: string,
  retentionPolicy: FileRetentionUpdateRequest['retentionPolicy'],
): Promise<FileRetentionUpdateResponse> {
  if (API_MODE !== 'http' || !token) {
    return Promise.reject(new MemberAssetsApiError('AUTH_REQUIRED', '需登录后修改保存期限', 401))
  }
  const body: FileRetentionUpdateRequest = { retentionPolicy }
  if (retentionPolicy === 'months_6' || retentionPolicy === 'long_term') {
    body.consentVersion = FILE_RETENTION_CONSENT_VERSION
  }
  return call<FileRetentionUpdateResponse>(
    `/files/${encodeURIComponent(fileId)}/retention`,
    token,
    'PATCH',
    body,
  )
}

/** 凭本人 token 换取文档的短期签名访问 URL（下载 / 预览）。 */
export function fetchAccessUrl(path: string, token: string): Promise<FileAccessUrlResponse> {
  return call<FileAccessUrlResponse>(path, token)
}

/**
 * 同 fetchAccessUrl，另带本机终端身份：拿到的地址要画成二维码给手机扫的页面用它，
 * 服务端验过终端才按扫码带走的有效期封顶。没有终端身份时发出的请求与 fetchAccessUrl 相同。
 */
export function fetchTakeawayAccessUrl(path: string, token: string): Promise<FileAccessUrlResponse> {
  return call<FileAccessUrlResponse>(path, token, 'GET', undefined, terminalAttributedFetch)
}
