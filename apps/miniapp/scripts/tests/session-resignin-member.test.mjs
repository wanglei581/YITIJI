/**
 * 401 静默补签只续同一位会员：真跑 utils/auth.js + utils/request.js + utils/storage.js，只有 wx 是替身。
 *
 * 规格：
 *   - 补签请求带上本机记的当前会员号（expectedEndUserId）；没有会员号就不发补签，照旧走重新登录；
 *   - 服务端说不是同一位、或回来的会话不是同一位：清掉会话，回来的那份一个字都不写，按「登录已失效」走；
 *   - 服务端不认这个字段（400）：按补签失败处理，要求重新登录，不打转；
 *   - 令牌自然过期（本机令牌与资料已被清掉）、冷启动、旧版本升级上来：照样认得出是哪一位；
 *   - 登录只写成一半：不拿上一位的会员号去续。
 *
 * 末尾一组是反向变异：在内存里改坏一处，对应场景必须判红，且红的是断言。
 * 会话代际与晚到回调归 session-generation.test.mjs 管，这里不重复。由 `verify:session-generation` 拉起。
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const MINIAPP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const UTILS = path.join(MINIAPP, 'utils')

const KEY = { TOKEN: 'zyd_token', USER: 'zyd_user', ELIGIBLE: 'resignin_eligible' }
const RELOGIN_COPY = '登录已失效，请重新登录'

const flush = () => new Promise((resolve) => setTimeout(resolve, 0))
const plain = (value) => JSON.parse(JSON.stringify(value === undefined ? null : value))

/** 带看门狗：防护被改坏后请求可能永远不落地，不能让用例挂住。 */
async function settle(promise, timeoutMs = 1000) {
  let timer = null
  const watchdog = new Promise((resolve) => {
    timer = setTimeout(() => resolve({ ok: false, error: { statusCode: 'TIMEOUT' } }), timeoutMs)
  })
  const settled = promise.then((value) => ({ ok: true, value }), (error) => ({ ok: false, error }))
  const result = await Promise.race([settled, watchdog])
  clearTimeout(timer)
  return result
}

function jwt(sub, ttlSeconds) {
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds
  return `${enc({ alg: 'HS256', typ: 'JWT' })}.${enc(sub === undefined ? { exp } : { sub, exp })}.sig`
}

const TOKEN_A = jwt('cm9a7kq2x0001', 3600)
const TOKEN_A2 = jwt('cm9a7kq2x0001', 7200)
const TOKEN_B = jwt('cm9b3wz8e0007', 3600)
const TOKEN_B2 = jwt('cm9b3wz8e0007', 7200)
const TOKEN_B_EXPIRED = jwt('cm9b3wz8e0007', -60)
const USER_A = { id: 'cm9a7kq2x0001', phoneMasked: '136****5521', nickname: null }
const USER_B = { id: 'cm9b3wz8e0007', phoneMasked: '135****8064', nickname: null }

// ── wx 替身 ─────────────────────────────────────────────────────────────
// failSet / failRemove：哪几格写 / 删会失败；mode 'throw' 抛异常，'silent' 不抛但什么也没发生。
// failRead：哪几格读会抛异常。
function createWx(seed) {
  const store = seed instanceof Map ? new Map(seed) : new Map()
  const faults = { failSet: [], failRemove: [], failRead: [], mode: 'silent' }
  const calls = { login: [], request: [], upload: [], writes: [] }
  return {
    store,
    faults,
    calls,
    getStorageSync(key) {
      if (faults.failRead.includes(key)) throw new Error('getStorageSync failed')
      return store.has(key) ? store.get(key) : ''
    },
    setStorageSync(key, value) {
      calls.writes.push([key, plain(value)])
      if (faults.failSet.includes(key)) {
        if (faults.mode === 'throw') throw new Error('setStorageSync failed')
        return
      }
      store.set(key, plain(value))
    },
    removeStorageSync(key) {
      if (faults.failRemove.includes(key)) {
        if (faults.mode === 'throw') throw new Error('removeStorageSync failed')
        return
      }
      store.delete(key)
    },
    login: (opts) => { calls.login.push(opts) },
    request: (opts) => { calls.request.push(opts) },
    uploadFile: (opts) => { calls.upload.push(opts) },
    getAccountInfoSync: () => ({ miniProgram: { envVersion: 'release' } }),
  }
}

/** store：冷启动——换一个进程，盘上的内容原样还在。mutate：在内存里改写源码，磁盘不动。 */
function createRuntime({ store, mutate } = {}) {
  const wx = createWx(store)
  const sandbox = { wx, console }
  sandbox.globalThis = sandbox
  vm.createContext(sandbox)
  const cache = new Map()
  const load = (name) => {
    if (cache.has(name)) return cache.get(name).exports
    const file = path.join(UTILS, `${name}.js`)
    let source = fs.readFileSync(file, 'utf8')
    if (mutate) source = mutate(name, source)
    const mod = { exports: {} }
    cache.set(name, mod)
    vm.compileFunction(source, ['module', 'exports', 'require'], { parsingContext: sandbox, filename: file })(
      mod, mod.exports, (spec) => load(String(spec).replace(/^\.\//, '').replace(/\.js$/, '')),
    )
    return mod.exports
  }
  const ctx = { wx, auth: load('auth'), net: load('request'), guard: load('page-guard'), events: [] }
  ctx.auth.subscribeSessionChange((change) => ctx.events.push(change.reason))
  ctx.resigninCalls = () => wx.calls.request.filter((c) => c.url.endsWith('/member/auth/wx-resignin'))
  return ctx
}

/** 业务请求与上传只有底层 wx API 不同，补签是同一层，两条都跑。 */
const TRANSPORTS = [
  {
    name: 'request',
    send: (ctx) => ctx.net.request('/member/print-orders'),
    calls: (ctx) => ctx.wx.calls.request.filter((c) => !c.url.endsWith('/member/auth/wx-resignin')),
    reply: (call, statusCode, body) => call.success({ statusCode, data: body }),
  },
  {
    name: 'uploadFile',
    send: (ctx) => ctx.net.uploadFile('/files/kiosk-upload', 'wxfile://tmp.pdf'),
    calls: (ctx) => ctx.wx.calls.upload,
    reply: (call, statusCode, body) => call.success({ statusCode, data: JSON.stringify(body) }),
  },
]
const [REQUEST] = TRANSPORTS

const SESSION_401 = { error: { code: 'MEMBER_TOKEN_INVALID', message: '登录已失效,请重新登录' } }
const NOT_SAME_MEMBER = { error: { code: 'MEMBER_SESSION_EXPIRED', message: '会话已失效,请重新登录' } }
const FIELD_REJECTED = {
  error: {
    code: 'VALIDATION_FAILED',
    message: 'expectedEndUserId: property expectedEndUserId should not exist',
    details: ['expectedEndUserId: property expectedEndUserId should not exist'],
  },
}

const authHeader = (call) => (call && call.header && call.header.Authorization) || null
const login = (ctx, token, user) => ctx.auth.saveSession({ token, user })
/** 本机换成一张过期令牌；资料与补签资格不动（真机上是 30 分钟到点）。 */
const expire = (ctx) => ctx.wx.store.set(KEY.TOKEN, jwt(JSON.parse(Buffer.from(ctx.wx.store.get(KEY.TOKEN).split('.')[1], 'base64url')).sub, -60))

function loggedInAsB(opts) {
  const ctx = createRuntime(opts)
  assert.equal(login(ctx, TOKEN_B, USER_B), true)
  return ctx
}

/** 本机先后登录过两位，现在是 B，令牌已过期：令牌与资料一读就清，只剩补签资格。 */
function expiredB(opts) {
  const ctx = createRuntime(opts)
  assert.equal(login(ctx, TOKEN_A, USER_A), true)
  ctx.auth.logout()
  assert.equal(login(ctx, TOKEN_B, USER_B), true)
  expire(ctx)
  ctx.events.length = 0
  ctx.wx.calls.writes.length = 0
  return ctx
}

/** 业务请求被 401，走到「补签请求已发出」那一步。 */
async function reachResignin(ctx, tr, label = '补签请求应当已发出') {
  const pending = settle(tr.send(ctx))
  await flush()
  const sent = tr.calls(ctx).length
  tr.reply(tr.calls(ctx)[sent - 1], 401, SESSION_401)
  await flush()
  assert.equal(ctx.wx.calls.login.length, 1, '先拿微信 code')
  ctx.wx.calls.login[0].success({ code: 'CODE-1' })
  await flush()
  assert.equal(ctx.resigninCalls().length, 1, label)
  return { pending, sent }
}

function assertSessionGone(ctx) {
  assert.equal(ctx.auth.getToken(), null)
  assert.equal(ctx.auth.getUser(), null)
  assert.equal(ctx.auth.isLoggedIn(), false)
  assert.equal(ctx.auth.canSilentResignin(), false)
  for (const key of Object.values(KEY)) assert.equal(ctx.wx.store.has(key), false, `${key} 应已清掉`)
}

/** 盘上与写入记录里都不得出现 A 的令牌或资料。 */
function assertNothingOfAWritten(ctx) {
  const written = JSON.stringify(ctx.wx.calls.writes)
  for (const trace of [TOKEN_A, TOKEN_A2, USER_A.id, USER_A.phoneMasked]) {
    assert.equal(written.includes(trace), false, `写入记录里出现了另一位的内容：${trace}`)
  }
}

/** 会话清掉之后不再补签：下一条请求的 401 原样交回页面。 */
async function assertNoMoreResignin(ctx, tr) {
  const logins = ctx.wx.calls.login.length
  const resignins = ctx.resigninCalls().length
  const again = settle(tr.send(ctx))
  await flush()
  const call = tr.calls(ctx)[tr.calls(ctx).length - 1]
  assert.equal(authHeader(call), null, '不得再带任何令牌')
  tr.reply(call, 401, SESSION_401)
  const result = await again
  assert.equal(result.ok, false)
  assert.equal(result.error.statusCode, 401)
  assert.equal(ctx.wx.calls.login.length, logins, '不得再拿微信 code')
  assert.equal(ctx.resigninCalls().length, resignins, '不得再发补签')
}

// ── 场景（都能带 mutate 再跑一遍）───────────────────────────────────────

/** 补签请求只带 code 与当前会员号；同一位回来就正常续上并重放。 */
async function carriesMemberAndRenews(tr, ctx, expectAuth) {
  const generation = ctx.auth.sessionGeneration()
  const pendingFirst = settle(tr.send(ctx))
  await flush()
  assert.equal(authHeader(tr.calls(ctx)[0]), expectAuth)
  tr.reply(tr.calls(ctx)[0], 401, SESSION_401)
  await flush()
  assert.equal(ctx.wx.calls.login.length, 1, '认得出是哪一位，就要去补签')
  ctx.wx.calls.login[0].success({ code: 'CODE-1' })
  await flush()

  const call = ctx.resigninCalls()[0]
  assert.ok(call, '补签请求应当已发出')
  assert.equal(call.method, 'POST')
  assert.deepEqual(plain(call.data), { code: 'CODE-1', expectedEndUserId: USER_B.id }, '带 code 与当前会员号，不多不少')
  assert.equal(authHeader(call), null, '补签请求不带令牌')

  call.success({ statusCode: 201, data: { data: { token: TOKEN_B2, user: USER_B } } })
  await flush()
  const replay = tr.calls(ctx)[1]
  assert.ok(replay, '续上之后重放原请求')
  assert.equal(authHeader(replay), `Bearer ${TOKEN_B2}`)
  tr.reply(replay, 200, { data: { ok: 1 } })
  const result = await pendingFirst
  assert.equal(result.ok, true)
  assert.equal(tr.calls(ctx).length, 2, '只重放一次')
  assert.equal(ctx.auth.getToken(), TOKEN_B2)
  assert.equal(ctx.auth.getUser().id, USER_B.id)
  assert.equal(ctx.auth.sessionGeneration(), generation, '续签不换代')
  assert.equal(ctx.auth.canSilentResignin(), true)
  assert.equal(ctx.wx.store.get(KEY.ELIGIBLE), USER_B.id, '补签资格仍记着这一位')
}

/** 令牌还没到点、服务端先说不行。 */
const renewsOnServer401 = (tr, opts) => carriesMemberAndRenews(tr, loggedInAsB(opts), `Bearer ${TOKEN_B}`)

/** 令牌自然过期：本机令牌与资料已被清掉，仍认得出是这一位。 */
async function renewsAfterLocalExpiry(tr, opts) {
  const ctx = loggedInAsB(opts)
  expire(ctx)
  assert.equal(ctx.auth.getToken(), null)
  assert.equal(ctx.wx.store.has(KEY.USER), false, '前提：过期时资料已被一起清掉')
  await carriesMemberAndRenews(tr, ctx, null)
}

/** 过期之后关掉再打开（连开两次）：仍认得出。 */
async function renewsAfterColdStart(tr, opts) {
  const warm = loggedInAsB(opts)
  expire(warm)
  const first = createRuntime({ ...opts, store: warm.wx.store })
  assert.equal(first.auth.isLoggedIn(), false)
  const second = createRuntime({ ...opts, store: first.wx.store })
  await carriesMemberAndRenews(tr, second, null)
}

/** 旧版本升级上来：资格只记了 1，令牌与资料还在（过没过期都算）。 */
async function renewsAfterUpgrade(tr, token, opts) {
  const store = new Map([[KEY.ELIGIBLE, 1], [KEY.TOKEN, token], [KEY.USER, USER_B]])
  const ctx = createRuntime({ ...opts, store })
  await carriesMemberAndRenews(tr, ctx, token === TOKEN_B ? `Bearer ${TOKEN_B}` : null)
}

/** 服务端说不是同一位：清掉会话，按「登录已失效」走。 */
async function serverSaysNotSameMember(tr, opts) {
  const ctx = expiredB(opts)
  const { pending, sent } = await reachResignin(ctx, tr)
  assert.equal(ctx.resigninCalls()[0].data.expectedEndUserId, USER_B.id, '要续的是现在这一位')
  ctx.resigninCalls()[0].success({ statusCode: 401, data: NOT_SAME_MEMBER })
  const result = await pending
  assert.equal(result.ok, false)
  assert.equal(result.error.statusCode, 401)
  assert.equal(result.error.message, RELOGIN_COPY)
  assert.equal(tr.calls(ctx).length, sent, '不重放')
  assertSessionGone(ctx)
  assertNothingOfAWritten(ctx)
  assert.deepEqual(ctx.events, ['logout'], '页面收到一次登出通知')
  await assertNoMoreResignin(ctx, tr)
}

/** 服务端没拦、回来的会话不是同一位：一个字都不写。 */
async function returnedSessionIsNotSameMember(tr, returned, opts) {
  const ctx = expiredB(opts)
  const { pending, sent } = await reachResignin(ctx, tr)
  ctx.wx.calls.writes.length = 0
  ctx.resigninCalls()[0].success({ statusCode: 201, data: { data: returned } })
  const result = await pending
  assert.deepEqual(ctx.wx.calls.writes, [], '回来的会话一个字都不许写')
  assert.equal(result.ok, false)
  assert.equal(result.error.statusCode, 401)
  assert.equal(result.error.message, RELOGIN_COPY)
  assert.equal(tr.calls(ctx).length, sent, '不重放')
  assertSessionGone(ctx)
  assert.deepEqual(ctx.events, ['logout'])
  await assertNoMoreResignin(ctx, tr)
}

/** 令牌还没到点时收到另一位的会话：原会话不被覆盖，直接清掉。 */
async function returnedSessionDoesNotOverwrite(tr, opts) {
  const ctx = loggedInAsB(opts)
  const { pending } = await reachResignin(ctx, tr)
  ctx.wx.calls.writes.length = 0
  ctx.resigninCalls()[0].success({ statusCode: 201, data: { data: { token: TOKEN_A2, user: USER_A } } })
  const result = await pending
  assertNothingOfAWritten(ctx)
  assert.equal(result.ok, false)
  assertSessionGone(ctx)
}

/** 服务端不认这个字段：按补签失败处理，页面拿到的是登录失效，不是「提交内容有误」。 */
async function serverRejectsField(tr, opts) {
  const ctx = expiredB(opts)
  const { pending, sent } = await reachResignin(ctx, tr)
  ctx.resigninCalls()[0].success({ statusCode: 400, data: FIELD_REJECTED })
  const result = await pending
  assert.equal(result.ok, false)
  assert.equal(result.error.statusCode, 401, '交回页面的是登录失效')
  assert.equal(result.error.code, 'MEMBER_TOKEN_INVALID')
  assert.equal(result.error.message, RELOGIN_COPY)
  assert.equal(tr.calls(ctx).length, sent, '不重放')
  assertSessionGone(ctx)
  await assertNoMoreResignin(ctx, tr)
}

/** 别的业务码照旧原样抛给页面（这次没有改这条路）。 */
async function otherResigninErrorsStillSurface(tr, opts) {
  for (const [statusCode, code] of [[401, 'MEMBER_NOT_BOUND'], [403, 'ACCOUNT_UNAVAILABLE'], [401, 'MEMBER_LEGAL_VERSION_STALE']]) {
    const ctx = loggedInAsB(opts)
    const { pending } = await reachResignin(ctx, tr)
    ctx.resigninCalls()[0].success({ statusCode, data: { error: { code, message: '服务端原话' } } })
    const result = await pending
    assert.equal(result.ok, false)
    assert.equal(result.error.code, code)
    assert.equal(result.error.statusCode, statusCode)
    assertSessionGone(ctx)
  }
}

/** 没有会员号：不拿微信 code、不发补签，401 原样交回页面；页面判成要登录，不会停在等待里。 */
async function noMemberNoResignin(tr, seed, opts) {
  const ctx = createRuntime({ ...opts, store: new Map(seed) })
  assert.equal(ctx.auth.canSilentResignin(), false, '没有会员号就没有补签资格')
  const pending = settle(tr.send(ctx))
  await flush()
  tr.reply(tr.calls(ctx)[0], 401, SESSION_401)
  const result = await pending
  assert.equal(result.ok, false)
  assert.equal(result.error.statusCode, 401)
  assert.equal(result.error.message, RELOGIN_COPY)
  assert.equal(ctx.wx.calls.login.length, 0, '不得拿微信 code')
  assert.equal(ctx.resigninCalls().length, 0, '不得发补签')
  assert.equal(tr.calls(ctx).length, 1, '不重放')
  assert.equal(ctx.guard.resolveAccountState(ctx.auth, '').state, 'unusable')
  assert.equal(ctx.guard.resolveAccountState(ctx.auth, `u:${USER_B.id}`).state, 'changed')
}

/** 登录 B 时补签资格那一格写不进：不得留着上一位的。 */
async function eligibleWriteFails(mode, opts) {
  const ctx = createRuntime(opts)
  assert.equal(login(ctx, TOKEN_A, USER_A), true)
  Object.assign(ctx.wx.faults, { failSet: [KEY.ELIGIBLE], mode })
  assert.equal(login(ctx, TOKEN_B, USER_B), true, '会话本身写得下，登录照样成立')
  ctx.wx.faults.failSet = []
  assert.equal(ctx.auth.getUser().id, USER_B.id)
  assert.equal(ctx.wx.store.has(KEY.ELIGIBLE), false, '上一位的补签资格必须撤掉')

  expire(ctx)
  for (const run of [ctx, createRuntime({ ...opts, store: ctx.wx.store })]) {
    const pending = settle(REQUEST.send(run))
    await flush()
    REQUEST.reply(REQUEST.calls(run)[0], 401, SESSION_401)
    const result = await pending
    assert.equal(result.error.statusCode, 401)
    assert.equal(run.wx.calls.login.length, 0, '认不出是哪一位，不补签')
  }
}

/** 补签资格那一格写不进也删不掉：新会话一个字都不许写（否则会话是 B、资格还是 A）。读不出来不算已删掉。 */
async function eligibleStuck(mode, unreadable, opts) {
  const ctx = createRuntime(opts)
  assert.equal(login(ctx, TOKEN_A, USER_A), true)
  Object.assign(ctx.wx.faults, {
    failSet: [KEY.ELIGIBLE], failRemove: [KEY.ELIGIBLE], failRead: unreadable ? [KEY.ELIGIBLE] : [], mode,
  })
  ctx.wx.calls.writes.length = 0
  assert.equal(login(ctx, TOKEN_B, USER_B), false, '写不成就不能报登录成功')
  assert.deepEqual(ctx.wx.calls.writes.filter(([key]) => key !== KEY.ELIGIBLE), [], '令牌与资料都不许写')
  assert.equal(ctx.auth.isLoggedIn(), false, '本次运行内不认任何一位')
  assert.equal(ctx.auth.canSilentResignin(), false)
  assert.equal(ctx.wx.store.get(KEY.TOKEN), TOKEN_A)
  assert.equal(ctx.wx.store.get(KEY.ELIGIBLE), USER_A.id)

  // 存储恢复之后再登录一次即可。
  Object.assign(ctx.wx.faults, { failSet: [], failRemove: [], failRead: [] })
  assert.equal(login(ctx, TOKEN_B, USER_B), true)
  assert.equal(ctx.wx.store.get(KEY.ELIGIBLE), USER_B.id)
}

/** 登录拿到的令牌里没有会员号：登录不成立，上一位的补签资格也不留着（faulty：那一格还写不进、读不出）。 */
async function loginWithoutMemberId(faulty, opts) {
  const ctx = createRuntime(opts)
  assert.equal(login(ctx, TOKEN_A, USER_A), true)
  if (faulty) Object.assign(ctx.wx.faults, { failSet: [KEY.ELIGIBLE], failRead: [KEY.ELIGIBLE] })
  assert.equal(login(ctx, jwt(undefined, 3600), USER_B), false)
  Object.assign(ctx.wx.faults, { failSet: [], failRead: [] })
  assert.equal(ctx.wx.store.has(KEY.ELIGIBLE), false, '上一位的补签资格必须撤掉')
  assert.equal(createRuntime({ ...opts, store: ctx.wx.store }).auth.canSilentResignin(), false)
}

/** 登录 B 只写成了补签资格，令牌与资料两格都没写成：冷启动后盘上仍是 A，A 过期后不得拿 B 去续。 */
async function onlyEligibleWritten(mode, opts) {
  const warm = createRuntime(opts)
  assert.equal(login(warm, TOKEN_A, USER_A), true)
  Object.assign(warm.wx.faults, { failSet: [KEY.TOKEN, KEY.USER], mode })
  assert.equal(login(warm, TOKEN_B, USER_B), false)
  assert.equal(warm.wx.store.get(KEY.TOKEN), TOKEN_A, '前提：令牌与资料还是上一位')

  const cold = createRuntime({ ...opts, store: warm.wx.store })
  expire(cold)
  assert.equal(cold.auth.canSilentResignin(), false, '资格与会话认的不是同一位，不补签')
  const pending = settle(REQUEST.send(cold))
  await flush()
  REQUEST.reply(REQUEST.calls(cold)[0], 401, SESSION_401)
  const result = await pending
  assert.equal(result.error.statusCode, 401)
  assert.equal(cold.wx.calls.login.length, 0)
}

/** 登录时先换补签资格、后写会话：中途被杀掉也不会出现「会话是新的、资格是旧的」。 */
async function eligibleGoesFirst(opts) {
  const ctx = createRuntime(opts)
  assert.equal(login(ctx, TOKEN_A, USER_A), true)
  ctx.wx.calls.writes.length = 0
  assert.equal(login(ctx, TOKEN_B, USER_B), true)
  assert.deepEqual(ctx.wx.calls.writes.map(([key]) => key), [KEY.ELIGIBLE, KEY.TOKEN, KEY.USER])
  assert.equal(ctx.wx.store.get(KEY.ELIGIBLE), USER_B.id)
}

// ── 用例 ────────────────────────────────────────────────────────────────

const OTHER_MEMBER_SESSIONS = [
  ['令牌与资料都是另一位', { token: TOKEN_A2, user: USER_A }],
  ['令牌是另一位，资料是本人', { token: TOKEN_A2, user: USER_B }],
  ['令牌是本人，资料是另一位', { token: TOKEN_B2, user: USER_A }],
  ['令牌是另一位，没有资料', { token: TOKEN_A2 }],
  ['令牌里没有会员号', { token: jwt(undefined, 7200), user: USER_B }],
]

const NO_MEMBER_SEEDS = [
  ['从没登录过', []],
  ['只剩旧版本的资格 1，令牌与资料都没了', [[KEY.ELIGIBLE, 1]]],
  ['旧版本的资格 1，令牌与资料分属两个人', [[KEY.ELIGIBLE, 1], [KEY.TOKEN, TOKEN_B], [KEY.USER, USER_A]]],
  ['旧版本的资格 1，只剩资料', [[KEY.ELIGIBLE, 1], [KEY.USER, USER_B]]],
  ['旧版本的资格 1，令牌里没有会员号', [[KEY.ELIGIBLE, 1], [KEY.TOKEN, jwt(undefined, 3600)], [KEY.USER, USER_B]]],
  ['资格是别的形状', [[KEY.ELIGIBLE, { id: USER_B.id }]]],
  ['资格是 true', [[KEY.ELIGIBLE, true]]],
]

for (const tr of TRANSPORTS) {
  test(`[${tr.name}] 服务端先判失效：补签带当前会员号，同一位正常续上`, () => renewsOnServer401(tr))
  test(`[${tr.name}] 令牌自然过期：资料已清掉，补签仍带当前会员号`, () => renewsAfterLocalExpiry(tr))
  test(`[${tr.name}] 过期后冷启动：补签仍带当前会员号`, () => renewsAfterColdStart(tr))
  test(`[${tr.name}] 旧版本升级（令牌没过期）：认得出这一位`, () => renewsAfterUpgrade(tr, TOKEN_B))
  test(`[${tr.name}] 旧版本升级（令牌已过期）：认得出这一位`, () => renewsAfterUpgrade(tr, TOKEN_B_EXPIRED))
  test(`[${tr.name}] 服务端说不是同一位：清会话，按登录已失效走`, () => serverSaysNotSameMember(tr))
  for (const [label, returned] of OTHER_MEMBER_SESSIONS) {
    test(`[${tr.name}] 回来的会话不是同一位（${label}）：一个字都不写`, () => returnedSessionIsNotSameMember(tr, returned))
  }
  test(`[${tr.name}] 令牌没过期时回来另一位的会话：不覆盖，清会话`, () => returnedSessionDoesNotOverwrite(tr))
  test(`[${tr.name}] 服务端不认这个字段（400）：要求重新登录，不打转`, () => serverRejectsField(tr))
  test(`[${tr.name}] 补签的其他业务码照旧抛给页面`, () => otherResigninErrorsStillSurface(tr))
  for (const [label, seed] of NO_MEMBER_SEEDS) {
    test(`[${tr.name}] 没有会员号（${label}）：不补签，走重新登录`, () => noMemberNoResignin(tr, seed))
  }
}

for (const mode of ['throw', 'silent']) {
  test(`登录时补签资格写不进(${mode})：不留上一位的，过期后不补签`, () => eligibleWriteFails(mode))
  test(`登录时补签资格写不进也删不掉(${mode})：新会话不写`, () => eligibleStuck(mode, false))
  test(`登录时补签资格写不进也删不掉、还读不出来(${mode})：新会话不写`, () => eligibleStuck(mode, true))
  test(`登录只写成了补签资格(${mode})：冷启动后不拿它去续上一位`, () => onlyEligibleWritten(mode))
}
test('登录拿到的令牌里没有会员号：不成立，不留上一位的补签资格', () => loginWithoutMemberId(false))
test('登录拿到的令牌里没有会员号，补签资格又写不进、读不出：同样不留', () => loginWithoutMemberId(true))
test('登录时先换补签资格，再写令牌与资料', () => eligibleGoesFirst())

test('主动退出之后没有会员号，不补签', async () => {
  const ctx = loggedInAsB()
  ctx.auth.logout()
  assertSessionGone(ctx)
  await assertNoMoreResignin(ctx, REQUEST)
})

test('两条请求同时 401：只补签一次，带的是同一位', async () => {
  const ctx = loggedInAsB()
  const pending = [settle(REQUEST.send(ctx)), settle(REQUEST.send(ctx))]
  await flush()
  REQUEST.calls(ctx).forEach((call) => REQUEST.reply(call, 401, SESSION_401))
  await flush()
  assert.equal(ctx.wx.calls.login.length, 1)
  ctx.wx.calls.login[0].success({ code: 'CODE-1' })
  await flush()
  assert.deepEqual(ctx.resigninCalls().map((call) => call.data.expectedEndUserId), [USER_B.id])
  ctx.resigninCalls()[0].success({ statusCode: 401, data: NOT_SAME_MEMBER })
  for (const p of pending) {
    const result = await p
    assert.equal(result.error.statusCode, 401)
    assert.equal(result.error.message, RELOGIN_COPY)
  }
  assertSessionGone(ctx)
  assert.deepEqual(ctx.events.filter((reason) => reason === 'logout'), ['logout'], '只登出一次')
})

// ── 反向变异：改坏一处，上面的断言必须判红 ────────────────────────────────

function mutator(target, pairs) {
  const source = fs.readFileSync(path.join(UTILS, `${target}.js`), 'utf8')
  for (const [from] of pairs) assert.ok(source.includes(from), `变异锚点已失效（${target}）：${from.slice(0, 60)}`)
  return (name, src) => (name === target ? pairs.reduce((out, [from, to]) => out.split(from).join(to), src) : src)
}

const MUTATIONS = [
  ['补签请求不带会员号', 'request', [['data: { code, expectedEndUserId: memberId },', 'data: { code },']], (opts) => renewsOnServer401(REQUEST, opts)],
  ['补签的会员号现读本机资料', 'auth', [[
    "const memberId = storage.get(storage.KEYS.RESIGNIN_ELIGIBLE);\n  return typeof memberId === 'string' ? memberId : '';",
    "const user = storage.get(storage.KEYS.USER);\n  return user && user.id ? String(user.id) : '';",
  ]], (opts) => renewsAfterLocalExpiry(REQUEST, opts)],
  ['登录时不记会员号，只记 1', 'auth', [['if (memberId && storage.set(storage.KEYS.RESIGNIN_ELIGIBLE, memberId) && resigninMemberId() === memberId) return true;', 'return storage.set(storage.KEYS.RESIGNIN_ELIGIBLE, 1);']], (opts) => renewsAfterLocalExpiry(REQUEST, opts)],
  ['补签写入前不核对是不是同一位', 'auth', [['  if (isResignin && !belongsTo(data, options.expectMember)) return false;\n', '']], (opts) => returnedSessionIsNotSameMember(REQUEST, { token: TOKEN_A2, user: USER_A }, opts)],
  ['只核对令牌不核对资料', 'auth', [["\n    && (!data.user || String(data.user.id) === memberId)", '']], (opts) => returnedSessionIsNotSameMember(REQUEST, { token: TOKEN_B2, user: USER_A }, opts)],
  ['只核对资料不核对令牌', 'auth', [['!!memberId && tokenSubject(data.token) === memberId', '!!memberId']], (opts) => returnedSessionIsNotSameMember(REQUEST, { token: TOKEN_A2, user: USER_B }, opts)],
  ['没过期时也不核对', 'auth', [['  if (isResignin && !belongsTo(data, options.expectMember)) return false;\n', '']], (opts) => returnedSessionDoesNotOverwrite(REQUEST, opts)],
  ['服务端拒收字段时把「提交内容有误」抛给页面', 'request', [["throw e && e.statusCode === 400 ? makeError('补签请求被服务端拒收', 400) : e;", 'throw e;']], (opts) => serverRejectsField(REQUEST, opts)],
  ['补签失败不清会话', 'auth', [['  if (!isSameSession(expected)) return false;\n  logout();', '  if (!isSameSession(expected)) return false;']], (opts) => serverSaysNotSameMember(REQUEST, opts)],
  ['没有会员号也补签', 'auth', [['return !!resigninMemberId();', 'return !!storage.get(storage.KEYS.RESIGNIN_ELIGIBLE);']], (opts) => noMemberNoResignin(REQUEST, [[KEY.ELIGIBLE, 1]], opts)],
  ['冷启动不补认旧版本的资格', 'auth', [['\nsettleResigninMember();\n', '\n']], (opts) => renewsAfterUpgrade(REQUEST, TOKEN_B_EXPIRED, opts)],
  ['冷启动补认时不看令牌与资料是不是同一位', 'auth', [['if (!eligible || !identityProven(token)) return;', 'if (!eligible) return;']], (opts) => noMemberNoResignin(REQUEST, [[KEY.ELIGIBLE, 1], [KEY.TOKEN, TOKEN_B], [KEY.USER, USER_A]], opts)],
  ['冷启动不撤认错人的资格', 'auth', [['else if (eligible !== memberId) storage.remove(storage.KEYS.RESIGNIN_ELIGIBLE);', '']], (opts) => onlyEligibleWritten('silent', opts)],
  ['资格写不进时留着上一位的', 'auth', [['  storage.remove(storage.KEYS.RESIGNIN_ELIGIBLE);\n  const left = storage.read(storage.KEYS.RESIGNIN_ELIGIBLE);\n  return left.ok && !left.found;', '  return true;']], (opts) => eligibleWriteFails('silent', opts)],
  ['资格撤不掉也照写新会话', 'auth', [['return left.ok && !left.found;', 'return true;']], (opts) => eligibleStuck('silent', false, opts)],
  ['资格读不出来当成已撤掉', 'auth', [['return left.ok && !left.found;', 'return !left.found;']], (opts) => eligibleStuck('silent', true, opts)],
  ['没有会员号也算记上了', 'auth', [['if (memberId && storage.set(', 'if (storage.set(']], (opts) => loginWithoutMemberId(true, opts)],
  ['不认补签资格的登记结果', 'auth', [['if (data.token && !recordResigninMember(tokenSubject(data.token))) return false;', 'if (data.token) recordResigninMember(tokenSubject(data.token));']], (opts) => eligibleStuck('throw', false, opts)],
  ['先写会话、后换补签资格', 'auth', [
    ['    if (data.token && !recordResigninMember(tokenSubject(data.token))) return false;\n', ''],
    ['  if (data.user) storage.set(storage.KEYS.USER, data.user);\n', '  if (data.user) storage.set(storage.KEYS.USER, data.user);\n  if (!isResignin && data.token && !recordResigninMember(tokenSubject(data.token))) return false;\n'],
  ], (opts) => eligibleGoesFirst(opts)],
]

for (const [name, target, pairs, scenario] of MUTATIONS) {
  test(`变异[${name}]必须判红`, async () => {
    const mutate = mutator(target, pairs)
    await assert.rejects(() => scenario({ mutate }), (err) => err && err.code === 'ERR_ASSERTION')
  })
}
