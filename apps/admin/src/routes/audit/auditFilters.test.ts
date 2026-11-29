import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { getAuditActionLabel } from '../../lib/auditActionLabels'
import {
  AUDIT_ACTION_FILTERS,
  EMPTY_AUDIT_FILTERS,
  auditFiltersKey,
  auditTargetTypeOptions,
  buildAuditQuery,
  effectiveAuditAction,
  hasAuditFilters,
  parseAuditFilters,
  withAuditFilters,
  type AuditFilterValues,
} from './auditFilters.ts'

function filters(overrides: Partial<AuditFilterValues> = {}): AuditFilterValues {
  return { ...EMPTY_AUDIT_FILTERS, ...overrides }
}

test('没填任何条件时，请求里只有分页', () => {
  assert.deepEqual(buildAuditQuery(EMPTY_AUDIT_FILTERS, 1, 20), { limit: 20, offset: 0 })
})

test('动作、操作人、对象类型、对象编号按服务端的参数名带上，前后空格去掉，页码换算成偏移', () => {
  const query = buildAuditQuery(
    filters({ action: 'file.delete', actorId: ' admin-id-1 ', targetType: 'file', targetId: ' file-id-9 ' }),
    3,
    50,
  )
  assert.deepEqual(query, {
    action: 'file.delete',
    actorId: 'admin-id-1',
    targetType: 'file',
    targetId: 'file-id-9',
    limit: 50,
    offset: 100,
  })
})

test('自己填了动作名就以它为准；只填了空格则仍用下拉里选的', () => {
  assert.equal(buildAuditQuery(filters({ action: 'file.delete', customAction: 'file.get_signed_url' }), 1, 20).action, 'file.get_signed_url')
  assert.equal(buildAuditQuery(filters({ action: 'file.delete', customAction: '   ' }), 1, 20).action, 'file.delete')
  assert.equal(buildAuditQuery(filters({ customAction: 'x.y' }), 1, 20).action, 'x.y')
  assert.equal(effectiveAuditAction(filters({ action: 'file.delete', customAction: 'x.y' })), 'x.y')
})

test('起止时间按浏览器本地时间转成 ISO；格式不对的不带', () => {
  const query = buildAuditQuery(filters({ startAt: '2026-11-29T09:30', endAt: '2026-11-30T18:05' }), 1, 20)
  assert.match(String(query.startAt), /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/)
  const start = new Date(String(query.startAt))
  assert.deepEqual([start.getFullYear(), start.getMonth() + 1, start.getDate(), start.getHours(), start.getMinutes()], [2026, 11, 29, 9, 30])
  const end = new Date(String(query.endAt))
  assert.deepEqual([end.getFullYear(), end.getMonth() + 1, end.getDate(), end.getHours(), end.getMinutes()], [2026, 11, 30, 18, 5])
  const broken = buildAuditQuery(filters({ startAt: 'not-a-time', endAt: '2026-13-45T25:61' }), 1, 20)
  assert.equal('startAt' in broken, false)
  assert.equal('endAt' in broken, false)
})

test('超过服务端上限（120 个字符）的条件先截断，免得整个请求被拒', () => {
  const query = buildAuditQuery(filters({ actorId: 'a'.repeat(300), targetId: 'b'.repeat(121), customAction: 'c'.repeat(500) }), 1, 20)
  assert.equal(String(query.actorId).length, 120)
  assert.equal(String(query.targetId).length, 120)
  assert.equal(String(query.action).length, 120)
})

test('筛选条件写进地址栏后，刷新读回来是同一组条件', () => {
  const values = filters({
    action: 'file.get_signed_url', actorId: 'admin-1', targetType: 'file', targetId: 'file-1',
    startAt: '2026-11-29T09:00', endAt: '2026-11-29T18:00',
  })
  const params = withAuditFilters(new URLSearchParams(), values)
  assert.equal(params.get('action'), 'file.get_signed_url')
  assert.equal(params.get('actorId'), 'admin-1')
  assert.equal(params.get('targetType'), 'file')
  assert.equal(params.get('targetId'), 'file-1')
  assert.equal(params.get('startAt'), '2026-11-29T09:00')
  assert.equal(params.get('endAt'), '2026-11-29T18:00')
  assert.deepEqual(parseAuditFilters(new URLSearchParams(params.toString())), values)
})

test('写地址栏只动筛选的键：别的参数保留，页码回到第一页', () => {
  const next = withAuditFilters(new URLSearchParams('page=4&pageSize=50&actorId=old&other=keep'), filters({ actorId: 'new' }))
  assert.equal(next.get('actorId'), 'new')
  assert.equal(next.get('pageSize'), '50')
  assert.equal(next.get('other'), 'keep')
  assert.equal(next.has('page'), false)
})

test('清空条件会把筛选的键全部从地址栏拿掉', () => {
  const next = withAuditFilters(
    new URLSearchParams('action=file.delete&actorId=a&targetType=file&targetId=f&startAt=2026-11-29T09:00&endAt=2026-11-29T18:00&pageSize=50'),
    EMPTY_AUDIT_FILTERS,
  )
  assert.equal(next.toString(), 'pageSize=50')
})

test('地址栏里只放生效的那个动作名：自己填的优先', () => {
  const next = withAuditFilters(new URLSearchParams(), filters({ action: 'file.delete', customAction: 'x.y' }))
  assert.deepEqual(next.getAll('action'), ['x.y'])
})

test('地址里的动作不在下拉里，读回来放进「自己填动作名」，输入框与实际筛选一致', () => {
  const values = parseAuditFilters(new URLSearchParams('action=some.other_action'))
  assert.equal(values.action, '')
  assert.equal(values.customAction, 'some.other_action')
  assert.equal(effectiveAuditAction(values), 'some.other_action')
  const listed = parseAuditFilters(new URLSearchParams('action=file.delete'))
  assert.equal(listed.action, 'file.delete')
  assert.equal(listed.customAction, '')
})

test('地址里的时间格式不对或不存在，就当没填（时间输入框也显示不了它们）', () => {
  for (const bad of ['2026-11-29 09:00', '2026-11-29T09:00:00.000Z', '2026-13-45T25:61', 'yesterday', '']) {
    const values = parseAuditFilters(new URLSearchParams({ startAt: bad, endAt: bad }))
    assert.equal(values.startAt, '', bad)
    assert.equal(values.endAt, '', bad)
  }
  assert.equal(parseAuditFilters(new URLSearchParams('startAt=2026-11-29T09:00:30')).startAt, '2026-11-29T09:00:30')
})

test('有没有筛选条件、条件有没有变，都按生效的内容判断', () => {
  assert.equal(hasAuditFilters(EMPTY_AUDIT_FILTERS), false)
  assert.equal(hasAuditFilters(filters({ customAction: '  ' })), false)
  for (const patch of [{ action: 'file.delete' }, { customAction: 'x.y' }, { actorId: 'a' }, { targetType: 'file' }, { targetId: 'f' }, { startAt: '2026-11-29T09:00' }, { endAt: '2026-11-29T09:00' }]) {
    assert.equal(hasAuditFilters(filters(patch)), true, JSON.stringify(patch))
  }
  assert.equal(auditFiltersKey(filters({ actorId: 'a' })), auditFiltersKey(filters({ actorId: 'a' })))
  assert.notEqual(auditFiltersKey(filters({ actorId: 'a' })), auditFiltersKey(filters({ actorId: 'b' })))
})

test('动作下拉：第一项是不限，没有重复项，每一项都有中文名', () => {
  assert.equal(AUDIT_ACTION_FILTERS[0], '')
  assert.equal(new Set(AUDIT_ACTION_FILTERS).size, AUDIT_ACTION_FILTERS.length)
  for (const action of AUDIT_ACTION_FILTERS.slice(1)) {
    const label = getAuditActionLabel(action)
    assert.ok(/[一-鿿]/.test(label) && label !== '其他操作', `${action} 没有中文名`)
  }
})

test('动作下拉里有「管理员取文件链接」等三项「谁看过什么」', () => {
  for (const [action, label] of [
    ['file.get_signed_url', '访问文件'],
    ['file.admin_access', '管理员访问文件'],
    ['feedback.contact_phone_revealed', '查看反馈联系手机'],
  ]) {
    assert.ok(AUDIT_ACTION_FILTERS.includes(action), `${action} 不在下拉里`)
    assert.equal(getAuditActionLabel(action), label)
  }
})

test('下拉里新增的三项，确实是服务端写审计用的动作名', () => {
  const files = readFileSync(new URL('../../../../../services/api/src/files/files.controller.ts', import.meta.url), 'utf8')
  const feedback = readFileSync(new URL('../../../../../services/api/src/member-feedback/member-feedback.service.ts', import.meta.url), 'utf8')
  assert.ok(files.includes("action: 'file.get_signed_url'"))
  assert.ok(files.includes("action: 'file.admin_access'"))
  assert.ok(feedback.includes("action: 'feedback.contact_phone_revealed'"))
})

test('对象类型下拉全是中文，地址里带了列表外的类型时补一项「其他对象」', () => {
  const options = auditTargetTypeOptions('')
  assert.deepEqual(options.find((option) => option.value === 'file'), { value: 'file', label: '文件' })
  assert.deepEqual(options.find((option) => option.value === 'EndUser'), { value: 'EndUser', label: '用户' })
  assert.deepEqual(options.find((option) => option.value === 'FeedbackTicket'), { value: 'FeedbackTicket', label: '用户反馈' })
  for (const option of options) assert.ok(/[一-鿿]/.test(option.label) && option.label !== '其他对象', option.value)
  assert.deepEqual(auditTargetTypeOptions('file'), options)
  const extra = auditTargetTypeOptions('some_new_type')
  assert.equal(extra.length, options.length + 1)
  assert.deepEqual(extra[extra.length - 1], { value: 'some_new_type', label: '其他对象' })
})
