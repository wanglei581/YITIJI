/**
 * 用户管理列表的接口层用例（verify:admin-users 调用）。
 *
 * 规格：手机号只在请求体里。查到什么、留什么痕、分页和拒绝口径与改入口之前一样；
 * 旧的 GET 入口带手机号时明确拒绝、不查库，不带手机号照旧；响应、日志、错误信息里没有完整手机号。
 */
import assert from 'node:assert/strict'
import { AdminUsersController } from '../../src/admin-users/admin-users.controller'
import { AdminUsersService } from '../../src/admin-users/admin-users.service'
import { AuditService } from '../../src/audit/audit.service'
import { MemberClosureService } from '../../src/member-privacy/member-closure.service'
import type { PrismaService } from '../../src/prisma/prisma.service'
import { phonePattern, startPhoneSearchApp } from './admin-phone-search-http'

const SEARCH = '/admin/users/search'

export async function verifyAdminUsersPhoneSearch(args: {
  prisma: PrismaService
  service: AdminUsersService
  adminId: string
  endUserId: string
  nickname: string
  phone: string
  pass: (message: string) => void
}): Promise<void> {
  const { prisma, service, adminId, endUserId, nickname, phone, pass } = args
  // 用例里换成会失败的实现时，控制器看到的仍是同一个服务。
  let current: Pick<AdminUsersService, 'list'> = service
  const app = await startPhoneSearchApp({
    controllers: [AdminUsersController],
    providers: [
      { provide: AdminUsersService, useValue: { list: (...input: Parameters<AdminUsersService['list']>) => current.list(...input) } },
      { provide: MemberClosureService, useValue: {} },
    ],
    prisma,
    adminId,
  })
  const leaked = phonePattern(phone)
  const searchAudits = () => prisma.auditLog.findMany({
    where: { actorId: adminId, action: 'admin.user.phone_search' },
    orderBy: { createdAt: 'asc' },
  })
  const auditOf = async (requestId: string | null) => (await searchAudits()).find((row) => row.requestId === requestId)
  const ids = (body: Record<string, unknown>) => (body.items as Array<{ id: string }>).map((item) => item.id)
  try {
    const before = (await searchAudits()).length
    const hit = await app.send('POST', SEARCH, { json: { page: 1, pageSize: 20, phone } })
    assert.equal(hit.status, 200)
    assert.equal(hit.cacheControl, 'no-store')
    assert.deepEqual(ids(hit.body), [endUserId])
    assert.equal((hit.body.items as Array<{ maskedPhone: string }>)[0]?.maskedPhone, `${phone.slice(0, 3)}****${phone.slice(-4)}`)
    const expected = await service.list({ page: 1, pageSize: 20, phone }, {
      actorId: adminId, actorRole: 'admin', ipAddress: null, userAgent: null, requestId: 'phone-search-parity',
    })
    assert.deepEqual(hit.body, JSON.parse(JSON.stringify(expected)), '返回字段应与改入口之前一致')
    const hitAudit = await auditOf(hit.requestId)
    assert.equal(hitAudit?.targetType, 'EndUser')
    assert.equal(hitAudit?.targetId, endUserId)
    assert.deepEqual(JSON.parse(hitAudit?.payloadJson ?? '{}'), { matched: true, queryType: 'exact_phone' })
    pass('POST 请求体按手机号查到人：返回字段不变、禁缓存，留痕的动作名与内容不变')

    const pageTwo = await app.send('POST', SEARCH, { json: { page: 2, pageSize: 10, phone } })
    assert.deepEqual([pageTwo.body.total, pageTwo.body.page, pageTwo.body.pageSize, ids(pageTwo.body).length], [1, 2, 10, 0])
    // 没注册过的号：换个号段，其余位沿用本次夹具的随机号。
    const missPhone = `199${phone.slice(3)}`
    const miss = await app.send('POST', SEARCH, { json: { phone: missPhone } })
    assert.deepEqual([miss.status, miss.body.total, miss.body.page, miss.body.pageSize], [200, 0, 1, 20])
    const missAudit = await auditOf(miss.requestId)
    assert.equal(missAudit?.targetId, null)
    assert.deepEqual(JSON.parse(missAudit?.payloadJson ?? '{}'), { matched: false, queryType: 'exact_phone' })
    pass('POST 翻页、默认分页与查不到人的口径不变，查不到也留痕')

    const beforeKeyword = (await searchAudits()).length
    const byKeyword = await app.send('POST', SEARCH, { json: {
      page: 1, pageSize: 20, keyword: nickname, enabled: 'true',
      registeredFrom: '2026-07-09T00:00:00.000Z', registeredTo: '2026-07-11T00:00:00.000Z',
    } })
    assert.deepEqual(ids(byKeyword.body), [endUserId])
    const disabledOnly = await app.send('POST', SEARCH, { json: { page: 1, pageSize: 100, enabled: 'false' } })
    const disabledItems = disabledOnly.body.items as Array<{ enabled: boolean }>
    assert.ok(disabledItems.length > 0 && disabledItems.every((item) => item.enabled === false))
    assert.equal((await searchAudits()).length, beforeKeyword)
    pass('POST 昵称、状态、注册日期筛选照常；不带手机号就不写手机号搜索审计')

    const beforeRejected = (await searchAudits()).length
    for (const [label, json, code] of [
      ['手机号与昵称同时查询', { phone, keyword: '会员' }, 'ADMIN_USER_SEARCH_CONFLICT'],
      ['多打了一位的手机号', { phone: `${phone}0` }, 'ADMIN_USER_PHONE_INVALID'],
      ['每页条数不在允许值里', { phone, pageSize: 7 }, 'VALIDATION_FAILED'],
      ['手机号超长', { phone: phone.repeat(4) }, 'VALIDATION_FAILED'],
      ['带了未登记的字段', { phone, mobile: phone }, 'VALIDATION_FAILED'],
      ['手机号不是文本', { phone: Number(phone) }, 'VALIDATION_FAILED'],
    ] as const) {
      const reply = await app.send('POST', SEARCH, { json })
      assert.deepEqual([reply.status, reply.body.error?.code], [400, code], label)
      assert.doesNotMatch(reply.raw, leaked, `${label}：错误响应带出了手机号`)
    }
    // 解析报错的原文会带着请求体片段（阳性对照在前），响应和日志都不能照搬它。
    assert.throws(() => JSON.parse(`[x${phone}]`), leaked)
    for (const text of [`[x${phone}]`, `{"phone":"${phone}"`]) {
      const broken = await app.send('POST', SEARCH, { text })
      assert.equal(broken.status, 400)
      assert.doesNotMatch(broken.raw, leaked, '请求体不是合法 JSON：错误响应带出了手机号')
    }
    assert.equal((await app.send('POST', SEARCH, { as: null, json: { phone } })).status, 401)
    const partner = await app.send('POST', SEARCH, { as: 'partner', json: { phone } })
    assert.deepEqual([partner.status, partner.body.error?.code], [403, 'AUTH_ROLE_FORBIDDEN'])
    assert.equal((await searchAudits()).length, beforeRejected, '被拒绝的查询不该留下「查过人」的痕')
    pass('POST 拒绝口径不变，未登录 401、非管理员 403；错误响应不带手机号')

    const listed: unknown[] = []
    current = { list: async (...input) => { listed.push(input[0]); return service.list(...input) } }
    const spaced = `${phone.slice(0, 3)} ${phone.slice(3, 7)} ${phone.slice(7)}`
    for (const params of [
      { page: '1', pageSize: '20', phone },
      { phone: phone.slice(0, 10) },
      { keyword: phone },
      { keyword: spaced },
      { keyword: spaced.replace(/ /g, '-') },
      { keyword: `+86 ${spaced}` },
      { keyword: `86${phone}` },
    ]) {
      const reply = await app.send('GET', `/admin/users?${new URLSearchParams(params as Record<string, string>)}`)
      assert.deepEqual([reply.status, reply.body.error?.code], [400, 'PHONE_IN_URL_REJECTED'])
      assert.match(reply.body.error?.message ?? '', /手机号不再放进网址，请刷新页面/)
      assert.doesNotMatch(reply.raw, leaked)
    }
    assert.equal((await app.send('GET', `/admin/users?phone=${phone}`, { as: null })).status, 401)
    assert.equal((await app.send('GET', `/admin/users?phone=${phone}`, { as: 'partner' })).status, 403)
    assert.deepEqual([listed.length, (await searchAudits()).length], [0, beforeRejected], '旧入口被拒绝时不查库、不留痕')
    const oldList = await app.send('GET', `/admin/users?${new URLSearchParams({ page: '1', pageSize: '20', keyword: nickname })}`)
    assert.deepEqual([oldList.status, oldList.cacheControl, ids(oldList.body)], [200, 'no-store', [endUserId]])
    assert.equal((await app.send('GET', '/admin/users?page=1&pageSize=20')).status, 200)
    assert.equal(listed.length, 2)
    pass('旧 GET 入口：带手机号回 400 与明确原因、不查库不留痕；不带手机号的列表与昵称查询照旧')

    current = new AdminUsersService(prisma, { write: async () => null } as unknown as AuditService)
    const unaudited = await app.send('POST', SEARCH, { json: { phone } })
    assert.deepEqual([unaudited.status, unaudited.body.error?.code], [503, 'ADMIN_USER_AUDIT_UNAVAILABLE'])
    current = new AdminUsersService(prisma, new AuditService({
      auditLog: { create: async (input: unknown) => { throw new Error(`审计写入失败 ${JSON.stringify(input)}`) } },
    } as unknown as PrismaService))
    const auditFailed = await app.send('POST', SEARCH, { json: { phone } })
    assert.deepEqual([auditFailed.status, auditFailed.body.error?.code], [503, 'ADMIN_USER_AUDIT_UNAVAILABLE'])
    current = { list: async () => { throw new Error(`查询失败 ${phone}`) } }
    const crashed = await app.send('POST', SEARCH, { json: { phone } })
    assert.equal(crashed.status, 500)
    for (const reply of [unaudited, auditFailed, crashed]) assert.doesNotMatch(reply.raw, leaked)
    pass('留痕写不进去就不返回结果；查询意外报错时错误响应不带手机号')

    const logs = app.logs()
    for (const marker of [
      'status=400 code=PHONE_IN_URL_REJECTED', 'status=400 code=ADMIN_USER_PHONE_INVALID',
      'status=500', 'status=503', 'Audit write failed (action=admin.user.phone_search',
    ]) assert.ok(logs.includes(marker), `阳性对照缺失，日志里应有：${marker}`)
    assert.doesNotMatch(logs, leaked, '日志里出现了完整手机号')
    const written = (await searchAudits()).slice(before)
    assert.ok(written.length >= 3)
    for (const row of written) {
      assert.doesNotMatch(JSON.stringify(row), leaked, '审计里出现了完整手机号')
      assert.equal(JSON.stringify(row).includes(missPhone), false)
    }
    pass('日志与审计里没有完整手机号（阳性对照：这些请求的失败日志确实收到了）')
  } finally {
    await app.close()
  }
}
