/**
 * 小程序静默续登录（POST /member/auth/wx-resignin）只续同一位会员。由 verify-member-auth 调用。
 *
 * 真实 HTTP（全局 ValidationPipe + 异常过滤器）+ 真实 Redis + 真实库；只有「微信 code 换 openid」是替身。
 *
 * 规格：
 *   - 不带 expectedEndUserId：行为与加字段之前一致（旧版小程序照旧能用）；
 *   - 带了且就是这个微信绑定的那一位：照常续上；
 *   - 带了但不是那一位：401，要求重新登录；不签发会话，不更新那一位的登录时间，也不透露那一位的账号状态；
 *   - 这个微信没绑账号：不论带不带，仍是 MEMBER_NOT_BOUND；
 *   - 全程不建号、不改绑 openid。
 */
import { randomBytes } from 'node:crypto'
import type { JwtService } from '@nestjs/jwt'
import type { Redis } from 'ioredis'
import { encryptPhone, hashPhone } from '../../src/common/crypto/phone-identity'
import type { RedisService } from '../../src/common/redis/redis.service'
import type { PrismaService } from '../../src/prisma/prisma.service'

interface Json { [k: string]: unknown }
interface Reply { status: number; json: Json }

export interface WxResigninCaseOptions {
  /** 形如 http://127.0.0.1:PORT/api/v1/member */
  base: string
  prisma: PrismaService
  redis: RedisService
  rawRedis: Redis
  jwt: JwtService
  check: (ok: boolean, label: string) => void
}

const WX_ENV = ['WECHAT_MINIAPP_APPID', 'WECHAT_MINIAPP_APPSECRET'] as const
const LEGAL = { termsVersion: 'draft-pending-legal-review', privacyVersion: 'draft-pending-legal-review' }

const errorOf = (reply: Reply) => (reply.json['error'] ?? {}) as { code?: string; message?: string }
const dataOf = (reply: Reply) => (reply.json['data'] ?? {}) as { token?: string; user?: { id?: string; phoneMasked?: string } }

export async function verifyWxResigninSameMember(options: WxResigninCaseOptions): Promise<void> {
  const { base, prisma, redis, rawRedis, jwt, check } = options
  const tail = Date.now().toString().slice(-8)
  const tag = randomBytes(4).toString('hex')
  const phoneA = `136${tail}`
  const phoneB = `135${tail}`
  const openidOfA = `openid-resignin-a-${tag}`
  const openidNobody = `openid-resignin-nobody-${tag}`
  const codeOfA = `js-code-a-${tag}`
  const codeNobody = `js-code-nobody-${tag}`
  const openidByCode: Record<string, string> = { [codeOfA]: openidOfA, [codeNobody]: openidNobody }
  const phoneHashes = [hashPhone(phoneA), hashPhone(phoneB)]

  const originalFetch = globalThis.fetch
  const savedEnv = WX_ENV.map((key) => [key, process.env[key]] as const)

  // 登录与续签都按 IP 每分钟限 10 次，这里一条一个测试 IP。
  async function post(path: string, body: Json): Promise<Reply> {
    const n = randomBytes(3)
    const res = await originalFetch(`${base}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `10.${n[0]}.${n[1]}.${n[2]}` },
      body: JSON.stringify(body),
    })
    return { status: res.status, json: (await res.json().catch(() => ({}))) as Json }
  }
  const resignin = (body: Json) => post('/auth/wx-resignin', body)
  const sessionsOf = async (id: string) => (await rawRedis.smembers(`member:user-sessions:${id}`)).sort().join(',')

  try {
    for (const key of WX_ENV) process.env[key] = `verify-resignin-${tag}`
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input))
      if (url.hostname !== 'api.weixin.qq.com') return originalFetch(input, init)
      if (url.pathname !== '/sns/jscode2session') throw new Error(`续登录不该调用 ${url.pathname}`)
      const openid = openidByCode[url.searchParams.get('js_code') ?? '']
      return new Response(JSON.stringify(openid ? { openid, session_key: 'unused' } : { errcode: 40029 }), { status: 200 })
    }) as typeof fetch

    await prisma.endUser.deleteMany({ where: { phoneHash: { in: phoneHashes } } })
    // A：这个微信绑定的账号。
    const a = await prisma.endUser.create({
      data: { phoneHash: hashPhone(phoneA), phoneEnc: encryptPhone(phoneA), wxOpenId: openidOfA, enabled: true, status: 'active' },
    })
    // B：另一个账号，走真实的短信登录接口建出来；登录接口不改微信绑定，后面一并核对。
    await redis.setEx(`member:sms:code:${hashPhone(phoneB)}`, 300, '246810')
    const smsLogin = await post('/auth/login', { phone: phoneB, code: '246810', ...LEGAL })
    const bId = dataOf(smsLogin).user?.id ?? ''
    check(smsLogin.status === 201 && !!bId && bId !== a.id, '前置：A 与 B 是两个账号')

    const bindings = async () => {
      const [rowA, rowB, stray] = await Promise.all([
        prisma.endUser.findUnique({ where: { id: a.id }, select: { wxOpenId: true } }),
        prisma.endUser.findUnique({ where: { id: bId }, select: { wxOpenId: true } }),
        prisma.endUser.count({ where: { wxOpenId: openidNobody } }),
      ])
      return `${rowA?.wxOpenId ?? 'none'}|${rowB?.wxOpenId ?? 'none'}|${stray}`
    }
    const expectedBindings = `${openidOfA}|none|0`
    check((await bindings()) === expectedBindings, '前置：这个微信绑定的是 A')

    /** 续成功：令牌与资料都是 A，会话登记在 A 名下，响应形状与加字段之前相同。 */
    async function expectResignedAsA(body: Json, label: string): Promise<void> {
      const before = await sessionsOf(a.id)
      const reply = await resignin(body)
      const { token, user } = dataOf(reply)
      const payload = token ? jwt.verify<{ sub: string; jti?: string }>(token, { audience: 'enduser' }) : null
      const after = await sessionsOf(a.id)
      check(
        reply.status === 201 && payload?.sub === a.id && user?.id === a.id
          && user?.phoneMasked === `136****${tail.slice(-4)}`
          && !!payload.jti && !before.includes(payload.jti) && after.includes(payload.jti)
          && (await redis.get(`member:session:${payload.jti}`)) === a.id
          && Object.keys(dataOf(reply)).sort().join(',') === 'token,user',
        `${label} → 201，续的是 A，会话登记在 A 名下（实际 ${reply.status} ${errorOf(reply).code ?? ''}）`,
      )
    }

    /** 被拒：状态码与错误码对得上，两个账号都没有新会话，A 的登录时间与微信绑定原样。 */
    async function expectRejected(body: Json, status: number, code: string, label: string): Promise<Reply> {
      const past = new Date('2026-01-01T00:00:00.000Z')
      await prisma.endUser.update({ where: { id: a.id }, data: { lastLoginAt: past } })
      const before = [await sessionsOf(a.id), await sessionsOf(bId)]
      const reply = await resignin(body)
      const rowA = await prisma.endUser.findUnique({ where: { id: a.id }, select: { lastLoginAt: true } })
      check(
        reply.status === status && errorOf(reply).code === code && !JSON.stringify(reply.json).includes('"token"'),
        `${label} → ${status} ${code}，不带令牌（实际 ${reply.status} ${errorOf(reply).code ?? ''}）`,
      )
      check(
        (await sessionsOf(a.id)) === before[0] && (await sessionsOf(bId)) === before[1]
          && rowA?.lastLoginAt?.getTime() === past.getTime() && (await bindings()) === expectedBindings,
        `${label} → 没有签发会话，登录时间与微信绑定都没动`,
      )
      return reply
    }

    // ① 不带字段：与现在一致
    await expectResignedAsA({ code: codeOfA }, '不带会员号')
    await expectResignedAsA({ code: codeOfA, expectedEndUserId: null }, '会员号是 null（按没带处理）')
    await expectRejected({ code: codeNobody }, 401, 'MEMBER_NOT_BOUND', '不带会员号，微信没绑账号')

    // ② 带字段且相符
    await expectResignedAsA({ code: codeOfA, expectedEndUserId: a.id }, '带会员号且就是 A')

    // ③ 带字段且不符：要求重新登录，什么都不签发
    const mismatched = await expectRejected(
      { code: codeOfA, expectedEndUserId: bId }, 401, 'MEMBER_SESSION_EXPIRED', '要续的是 B，微信绑定的是 A',
    )
    check(errorOf(mismatched).message === '会话已失效,请重新登录', '不符时的话术沿用现有「会话已失效,请重新登录」')
    check(
      !JSON.stringify(mismatched.json).includes(a.id) && !JSON.stringify(mismatched.json).includes('136****'),
      '不符时的响应不带 A 的会员号与手机号',
    )
    await expectRejected({ code: codeOfA, expectedEndUserId: '' }, 401, 'MEMBER_SESSION_EXPIRED', '带了空串（不是 A）')
    await expectRejected({ code: codeOfA, expectedEndUserId: a.id.toUpperCase() }, 401, 'MEMBER_SESSION_EXPIRED', '大小写不同（逐字比对）')

    // ④ 微信没绑账号：带不带都是 MEMBER_NOT_BOUND，也不建号
    await expectRejected({ code: codeNobody, expectedEndUserId: a.id }, 401, 'MEMBER_NOT_BOUND', '带 A，微信没绑账号')
    await expectRejected({ code: codeNobody, expectedEndUserId: bId }, 401, 'MEMBER_NOT_BOUND', '带 B，微信没绑账号')

    // ⑤ A 不可用：本人照旧 403；不是本人的只说「重新登录」，不透露 A 的账号状态
    await prisma.endUser.update({ where: { id: a.id }, data: { enabled: false, status: 'disabled' } })
    await expectRejected({ code: codeOfA }, 403, 'ACCOUNT_UNAVAILABLE', 'A 停用，不带会员号')
    await expectRejected({ code: codeOfA, expectedEndUserId: a.id }, 403, 'ACCOUNT_UNAVAILABLE', 'A 停用，带 A')
    await expectRejected({ code: codeOfA, expectedEndUserId: bId }, 401, 'MEMBER_SESSION_EXPIRED', 'A 停用，带 B')
    await prisma.endUser.update({ where: { id: a.id }, data: { enabled: true, status: 'active' } })

    // ⑥ 字段校验：只放进这一个字段，类型和长度照管
    for (const [body, label] of [
      [{ code: codeOfA, expectedEndUserId: 12345 }, '会员号不是字符串'],
      [{ code: codeOfA, expectedEndUserId: 'x'.repeat(65) }, '会员号超长'],
      [{ code: codeOfA, endUserId: a.id }, '白名单外的字段'],
      [{ expectedEndUserId: a.id }, '缺 code'],
    ] as Array<[Json, string]>) {
      await expectRejected(body, 400, 'VALIDATION_FAILED', label)
    }
  } finally {
    globalThis.fetch = originalFetch
    for (const [key, value] of savedEnv) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
    const rows = await prisma.endUser.findMany({ where: { phoneHash: { in: phoneHashes } }, select: { id: true } })
    for (const row of rows) await redis.revokeMemberSessions(row.id)
    await prisma.endUser.deleteMany({ where: { phoneHash: { in: phoneHashes } } })
    for (const hash of phoneHashes) await redis.del(`member:sms:code:${hash}`)
    for (const hash of phoneHashes) await redis.del(`member:sms:attempt:${hash}`)
  }
}
