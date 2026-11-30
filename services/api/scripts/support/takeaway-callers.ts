/**
 * 「扫码带走」只封一体机：各条门禁共用的请求方夹具。
 *
 * 规格：两个终端头都带、且验得过的请求才算一体机；小程序与本人手机、电脑不带终端头；
 * 只带一半、编的、别台的、停用或换代之后的票，以及任何自称是一体机的写法，都不算。
 *
 * 真实的 AiRequestContextMiddleware 与 TerminalSessionService，终端行落真实数据库，
 * 会话票按真实流程签发（启动票换会话票）；只把 Redis 换成内存表。
 */
import { randomUUID } from 'node:crypto'
import { JwtService } from '@nestjs/jwt'
import { AiRequestContextMiddleware } from '../../src/ai/usage/ai-request-context.middleware'
import { memberSessionKey } from '../../src/common/guards/end-user-auth.guard'
import type { RedisService } from '../../src/common/redis/redis.service'
import type { PrismaService } from '../../src/prisma/prisma.service'
import { TerminalSessionService } from '../../src/terminals/terminal-session.service'

export type RequestHeaders = Record<string, string>

export interface TakeawayCallers {
  jwt: JwtService
  redis: RedisService
  sessions: TerminalSessionService
  /** 一体机：两个终端头都带，验得过。 */
  kiosk: RequestHeaders
  /** 小程序与本人手机、电脑：不带终端头。 */
  phone: RequestHeaders
  /** 带了终端头或自称是一体机，但验不过的。 */
  unverified: Array<{ label: string; headers: RequestHeaders }>
  /** 会员登录头（会话落在内存表里）。 */
  member(endUserId: string): RequestHeaders
  /** 在真实的请求上下文中间件里跑一段代码，给不经 HTTP 的门禁用。 */
  run<T>(headers: RequestHeaders, work: () => Promise<T>): Promise<T>
  /** 终端会话查不了（Redis 回错）。 */
  failTerminalLookups(failing: boolean): void
  /** 到目前为止查过的 Redis 键。 */
  lookups(): string[]
  dispose(): Promise<void>
}

export async function takeawayCallers(prisma: PrismaService): Promise<TakeawayCallers> {
  const tag = randomUUID().replace(/-/g, '').slice(0, 10)
  const [own, other, disabled, rotated] = ['own', 'other', 'disabled', 'rotated'].map((name) => `takeaway-${name}-${tag}`) as [string, string, string, string]
  const ids = [own, other, disabled, rotated]
  await prisma.terminal.createMany({
    data: ids.map((id) => ({ id, terminalCode: id, agentToken: `agent-${id}`, deviceFingerprint: `fp-${id}` })),
  })

  const store = new Map<string, string>()
  const reads: string[] = []
  let failing = false
  const redis = {
    get: async (key: string) => {
      reads.push(key)
      // ReplyError：Redis 活着、回了一条错误。用它不会触发全局静默期，别的查询照常。
      if (failing && key.startsWith('term:session:')) throw Object.assign(new Error('WRONGTYPE'), { name: 'ReplyError' })
      return store.get(key) ?? null
    },
    getDel: async (key: string) => { const value = store.get(key) ?? null; store.delete(key); return value },
    setEx: async (key: string, _seconds: number, value: string) => { store.set(key, value) },
    unregisterMemberSession: async () => undefined,
  } as unknown as RedisService

  const jwt = new JwtService({ secret: `verify-takeaway-callers-${tag}-0123456789abcdef` })
  const sessions = new TerminalSessionService(redis, prisma, { validateTerminalToken: async () => undefined })
  const ticketFor = async (id: string): Promise<string> =>
    (await sessions.exchangeBootTicket((await sessions.createBootTicket(id, 'Bearer agent')).bootTicket)).sessionToken
  const [ownTicket, otherTicket, disabledTicket, rotatedTicket] = [await ticketFor(own), await ticketFor(other), await ticketFor(disabled), await ticketFor(rotated)]
  const unusedBootTicket = (await sessions.createBootTicket(own, 'Bearer agent')).bootTicket
  await prisma.terminal.update({ where: { id: disabled }, data: { enabled: false } })
  await prisma.terminal.update({ where: { id: rotated }, data: { credentialGeneration: { increment: 1 } } })

  const headers = (id: string | null, ticket: string | null): RequestHeaders => ({
    ...(id === null ? {} : { 'x-terminal-id': id }),
    ...(ticket === null ? {} : { 'x-terminal-session-token': ticket }),
  })
  const middleware = new AiRequestContextMiddleware(jwt, redis, prisma, sessions)

  return {
    jwt,
    redis,
    sessions,
    kiosk: headers(own, ownTicket),
    phone: {},
    unverified: [
      { label: '只带终端编号', headers: headers(own, null) },
      { label: '只带会话票', headers: headers(null, ownTicket) },
      { label: '编号是真的、票是编的', headers: headers(own, randomUUID()) },
      { label: '编号是真的、票是别台的', headers: headers(own, otherTicket) },
      { label: '票是真的、编号是编的', headers: headers(`no-such-${tag}`, ownTicket) },
      { label: '拿启动票当会话票', headers: headers(own, unusedBootTicket) },
      { label: '签发之后终端被停用', headers: headers(disabled, disabledTicket) },
      { label: '签发之后终端凭据换代', headers: headers(rotated, rotatedTicket) },
      { label: '自称是一体机（浏览器标识与自定义头）', headers: { 'user-agent': 'Kiosk/1.0', 'x-client': 'kiosk', 'x-kiosk': '1', 'x-terminal-verified': 'true' } },
    ],
    member(endUserId) {
      const sessionId = randomUUID()
      store.set(memberSessionKey(sessionId), endUserId)
      return { authorization: `Bearer ${jwt.sign({ sub: endUserId, jti: sessionId }, { audience: 'enduser', expiresIn: '10m' })}` }
    },
    run: (requestHeaders, work) => new Promise((resolve, reject) => {
      middleware.use({ headers: requestHeaders } as never, {} as never, () => { work().then(resolve, reject) })
    }),
    failTerminalLookups(next) { failing = next },
    lookups: () => [...reads],
    async dispose() { await prisma.terminal.deleteMany({ where: { id: { in: ids } } }) },
  }
}
