/**
 * 日志审计页的筛选条件：地址栏 ⇄ 输入框 ⇄ 接口参数。
 * 只放纯函数，不碰 React、浏览器和网络，单测直接跑。
 *
 * 服务端支持的筛选（services/api/src/audit/dto/audit-log-query.dto.ts）：
 * action / actorId / targetType / targetId / startAt / endAt，全部精确匹配。
 * 它不支持按登录名、角色或关键词查，所以页面上的「操作人」填的是账号编号。
 */
import type { AuditLogListQuery } from '../../services/api/audit'
import { getAuditTargetLabel } from '../../lib/auditActionLabels'

/** 服务端每个文本参数最长 120 个字符，超了整个请求会 400，所以先截断。 */
const MAX_TEXT = 120

export interface AuditFilterValues {
  /** 下拉里选的动作，空串 = 不限。 */
  action: string
  /** 自己填的动作名；填了就以它为准。 */
  customAction: string
  actorId: string
  targetType: string
  targetId: string
  /** datetime-local 输入框的值（浏览器本地时间），空串 = 不限。 */
  startAt: string
  endAt: string
}

export const EMPTY_AUDIT_FILTERS: AuditFilterValues = {
  action: '', customAction: '', actorId: '', targetType: '', targetId: '', startAt: '', endAt: '',
}

/**
 * 动作下拉。紧跟「查看用户详情」的三项是「谁看过什么」留的痕，服务端写入处：
 * file.get_signed_url ← files.controller.ts（后台文件页的「查看文件」走这条）；
 * file.admin_access ← files.controller.ts 与 document-conversion.controller.ts（管理员取下载或预览链接）；
 * feedback.contact_phone_revealed ← member-feedback.service.ts（管理员看反馈上的完整联系电话）。
 */
export const AUDIT_ACTION_FILTERS: readonly string[] = [
  '',
  'auth.password_login', 'auth.sms_login',
  'admin.user.detail.view', 'file.get_signed_url', 'file.admin_access', 'feedback.contact_phone_revealed',
  'admin.user.disable', 'print_job.create', 'order.mark_paid', 'resume.diagnosis_exported',
  'file.delete', 'file.cleanup_expired', 'job_ai_session.cleanup_expired', 'ai_resume_result.cleanup_expired',
  'job.review', 'job.publish', 'job.import', 'fair.review', 'fair.publish',
  'data_source.create', 'data_source.toggle', 'org.update', 'org.self_profile_update',
]

/**
 * 对象类型下拉，放常查的几类：「谁看了谁的资料」涉及的文件、用户、用户反馈，
 * 以及订单、打印任务、终端、机构、隐私权利申请。其余类型靠地址栏带入（见 auditTargetTypeOptions）。
 */
const AUDIT_TARGET_TYPES: readonly string[] = [
  'file', 'EndUser', 'FeedbackTicket', 'order', 'print_task', 'terminal', 'organization', 'user_data_request',
]

/**
 * 对象类型选项。地址里带了列表外的类型时补成一项，下拉才不会和实际筛选对不上；
 * 列表外的类型显示「其他对象」，不把内部类型名露给运营。
 */
export function auditTargetTypeOptions(current: string): Array<{ value: string; label: string }> {
  const values = current && !AUDIT_TARGET_TYPES.includes(current) ? [...AUDIT_TARGET_TYPES, current] : AUDIT_TARGET_TYPES
  return values.map((value) => ({ value, label: getAuditTargetLabel(value) }))
}

const FILTER_PARAM_KEYS = ['action', 'actorId', 'targetType', 'targetId', 'startAt', 'endAt'] as const

function clean(value: string | null | undefined): string {
  return (value ?? '').trim().slice(0, MAX_TEXT)
}

/** 自己填的动作名优先，没填才用下拉。 */
export function effectiveAuditAction(values: Pick<AuditFilterValues, 'action' | 'customAction'>): string {
  return clean(values.customAction) || clean(values.action)
}

export function hasAuditFilters(values: AuditFilterValues): boolean {
  return Boolean(effectiveAuditAction(values) || clean(values.actorId) || clean(values.targetType)
    || clean(values.targetId) || values.startAt || values.endAt)
}

/** 同一组筛选条件得到同一个字符串，用来判断「地址栏里的条件有没有变」。 */
export function auditFiltersKey(values: AuditFilterValues): string {
  return JSON.stringify([values.action, values.customAction, values.actorId, values.targetType, values.targetId, values.startAt, values.endAt])
}

/** 只认 datetime-local 的格式（年-月-日T时:分，可带秒）且是真实存在的时间，其余当作没填。 */
function localDateTime(value: string | null): string {
  const text = (value ?? '').trim()
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(text)) return ''
  return Number.isNaN(new Date(text).getTime()) ? '' : text
}

/** 从地址栏读筛选条件。动作不在下拉里的，放进「自己填动作名」，输入框和实际筛选才一致。 */
export function parseAuditFilters(params: URLSearchParams): AuditFilterValues {
  const action = clean(params.get('action'))
  const inList = AUDIT_ACTION_FILTERS.includes(action)
  return {
    action: inList ? action : '',
    customAction: inList ? '' : action,
    actorId: clean(params.get('actorId')),
    targetType: clean(params.get('targetType')),
    targetId: clean(params.get('targetId')),
    startAt: localDateTime(params.get('startAt')),
    endAt: localDateTime(params.get('endAt')),
  }
}

/**
 * 把筛选条件写进地址栏参数：只动筛选相关的键，每页条数等其他参数原样保留；
 * 筛选一变就回到第一页。地址里只放生效的那个动作名。
 */
export function withAuditFilters(base: URLSearchParams, values: AuditFilterValues): URLSearchParams {
  const next = new URLSearchParams(base)
  for (const key of FILTER_PARAM_KEYS) next.delete(key)
  next.delete('page')
  const entries: Array<[(typeof FILTER_PARAM_KEYS)[number], string]> = [
    ['action', effectiveAuditAction(values)],
    ['actorId', clean(values.actorId)],
    ['targetType', clean(values.targetType)],
    ['targetId', clean(values.targetId)],
    ['startAt', localDateTime(values.startAt)],
    ['endAt', localDateTime(values.endAt)],
  ]
  for (const [key, value] of entries) if (value) next.set(key, value)
  return next
}

// 把 datetime-local 值(本地时区)转成 ISO,供后端 startAt/endAt 用
function toIso(localValue: string): string | undefined {
  if (!localValue) return undefined
  const d = new Date(localValue)
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString()
}

/** 生成请求参数：没填的条件不带。 */
export function buildAuditQuery(values: AuditFilterValues, page: number, pageSize: number): AuditLogListQuery {
  const action = effectiveAuditAction(values)
  const actorId = clean(values.actorId)
  const targetType = clean(values.targetType)
  const targetId = clean(values.targetId)
  const startAt = toIso(values.startAt)
  const endAt = toIso(values.endAt)
  return {
    ...(action ? { action } : {}),
    ...(actorId ? { actorId } : {}),
    ...(targetType ? { targetType } : {}),
    ...(targetId ? { targetId } : {}),
    ...(startAt ? { startAt } : {}),
    ...(endAt ? { endAt } : {}),
    limit: pageSize,
    offset: (page - 1) * pageSize,
  }
}
