/**
 * verify:trtc-llm-proxy —— 数字人语音转发检查（TRTC_LLM_PROXY_ENABLED，默认关）
 *
 * 数字人的语音对话默认由腾讯云直接调大模型。转发打开后，腾讯云把每一轮发到我们自己的端点，
 * 遮盖、违禁词、输出检查与小青文字对话同一套，查完才把整段话交给它去念。这里守的是：
 *
 *   [A] 关着：发给腾讯云的 LLMConfig 与门禁自己按改动前写法拼出来的逐字节相同，请求体其余部分也不变，端点不存在（404）。
 *   [B] 密钥：开着没配密钥起不来；没带、带错一律同一个 401，上游没被调用。
 *   [C] 输入：遮盖（含念成汉字的号码）、最新一句的输入检查、历史里没过检查的旧话换占位、调用方的其它字段一律不取。
 *   [D] 输出：查过才交出去，一个字都不提前放；超时 / 报错 / 空回复给现有提示句，状态 200，不漏上游细节。
 *   [E] 并发：第 9 个同时在跑的 429；对方断开就释放名额、取消上游。
 *   [F] 地址：开着时 LLMConfig 指向我们自己，模型密钥不再发给腾讯云；拿这份配置原样打回来能走通。
 *   [G] 中途暂停、额度用完、数字人关掉：下一句不再调模型，念现有提示句。
 *   [H] 日志与落库：全程捕获的输出、计量行、拦截记录里都没有用户的话、模型的话、密钥和任务号。
 *   [I] 真实入口 src/main.ts：关着 404；开着没配密钥进程起不来；开着且 AI 暂停时走通一轮。
 *
 * 反向变异（实测结果见交付报告）：去掉输出检查 → [D] 红；去掉输入遮盖 → [C] 红；去掉密钥比较 → [B] 红。
 *
 * 不触网、不写库（本机假上游，发往腾讯云的请求在 fetch 处截下）；[I] 起真实入口，需要库与 Redis 可连。
 * 运行：pnpm --filter @ai-job-print/api verify:trtc-llm-proxy
 */
import 'reflect-metadata'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { ServiceUnavailableException } from '@nestjs/common'
import { MODULE_METADATA } from '@nestjs/common/constants'
import { DEFAULT_ROLE_SCOPE, buildGuardedSystemPrompt } from '../src/ai/llm/llm-guard'
import { registerSafetyBlockSink, type SafetyBlockRecord } from '../src/ai/safety/block-log'
import { DEVICE_FAULT_PROMPT_RULE } from '../src/ai/safety/device-fault'
import { flushAiUsageMeter, registerAiUsageSink, type AiUsageRow } from '../src/ai/usage/ai-usage-meter'
import { digitalHumanVerdict } from '../src/trtc/digital-human-availability'
import { assertTrtcDelegatedEndpoints } from '../src/trtc/trtc-delegated-endpoints'
import { trtcLlmProxyControllers } from '../src/trtc/trtc-llm-proxy.controller'
import { TRTC_LLM_PROXY_PATH } from '../src/trtc/trtc-llm-proxy.service'
import { TrtcController } from '../src/trtc/trtc.controller'
import { TrtcModule } from '../src/trtc/trtc.module'
import { TRTC_DEFAULT_SYSTEM_PROMPT, TrtcService, buildTrtcSessionDelegatedConfigs } from '../src/trtc/trtc.service'
import { bootApp, probe } from './support/boot-api-child'
import {
  ANSWERED, CLEAN, CONFIGURED_WORD, MODEL_KEY, ON, PAUSED, PROXY_KEY, OutputCapture, SAID, TASK_ID, caught, check, installFakeTencent,
  jsonOf, parseStream, say, secretsIn, speak, startFakeUpstream, startProxyApp, tally, user, withEnv,
  type EnvPatch, type FakeTencent, type FakeUpstream, type ProxyApp, type Reply,
} from './support/trtc-llm-proxy-fixture'
import { concurrencyChecks, inputChecks, outputChecks, pauseChecks } from './support/trtc-llm-proxy-turn-cases'

process.exitCode = 1
const watchdog = setTimeout(() => {
  say('  FAIL 门禁超过 480 秒未跑完，存在挂起路径，按失败处理')
  process.exit(1)
}, 480_000)

/** 会话登记不连 Redis：这里只看发给腾讯云的内容。 */
const registry = { reserve: async () => undefined, activate: async () => undefined, sessionForTask: async () => null } as never

/** 走真实 startSession，取它发给腾讯云的请求体原文。 */
async function sessionBody(tencent: FakeTencent): Promise<string> {
  const before = tencent.bodies.length
  await new TrtcService(registry).startSession('verify_user')
  return tencent.bodies[before] ?? ''
}
const llmConfigOf = (body: string): string => String(jsonOf<{ LLMConfig: string }>(body).LLMConfig)
const sessionLlmConfig = async (tencent: FakeTencent): Promise<string> => llmConfigOf(await sessionBody(tencent))

/** 抹掉每次都不同的两样：会话号（房间号、机器人号由它派生）和机器人签名。其余原样，用来逐字节比。 */
function stableBody(body: string): string {
  const { SessionId, AgentConfig } = jsonOf<{ SessionId: string; AgentConfig: { UserSig: string } }>(body)
  return [SessionId, AgentConfig?.UserSig].reduce<string>((text, value) => (value ? text.split(value).join('*') : text), body)
}

// ── [A] 关着 ─────────────────────────────────────────────────────────────────

/**
 * 期望值由门禁自己按改动前的写法拼，不调用 trtc.service.ts 里的拼装函数：
 * 键名、键序、History 5、Streaming true、DeepSeek 才带 ExtraBody，提示词经公共守卫补齐语音约束。
 */
function legacyLlmConfig(systemPrompt: string, model: string, apiUrl: string): string {
  return JSON.stringify({
    LLMType: 'openai', Model: model, APIKey: MODEL_KEY, APIUrl: apiUrl, SystemPrompt: guarded(systemPrompt), History: 5, Streaming: true,
    ...(model.startsWith('deepseek') ? { ExtraBody: { thinking: { type: 'disabled' } } } : {}),
  })
}
function guarded(systemPrompt: string): string {
  return buildGuardedSystemPrompt({ systemPrompt, roleScope: DEFAULT_ROLE_SCOPE, forbiddenWords: [CONFIGURED_WORD] }, { policyVariant: 'voice' })
}

async function offChecks(tencent: FakeTencent, capture: OutputCapture): Promise<void> {
  say('\n[A] 关着：配置一个字节不变，端点不存在')
  const DEEPSEEK = 'https://api.deepseek.com/v1/chat/completions'
  const QWEN = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions'
  const override = {
    LLMType: 'openai', Model: 'qwen-plus', APIKey: 'override-not-real', APIUrl: QWEN,
    Streaming: false, History: 3, SystemPrompt: '你是机构服务顾问。', Temperature: 0.2, ExtraBody: { enable_thinking: false }, MetaInfo: { trace: 't' },
  }
  const variants: Array<[string, EnvPatch, string]> = [
    ['默认配置', {}, legacyLlmConfig(TRTC_DEFAULT_SYSTEM_PROMPT, 'deepseek-v4-flash', DEEPSEEK)],
    ['自定义提示词', { TRTC_SYSTEM_PROMPT: '你是语音顾问小青' }, legacyLlmConfig('你是语音顾问小青', 'deepseek-v4-flash', DEEPSEEK)],
    ['非 DeepSeek 型号', { TRTC_LLM_MODEL: 'qwen-plus', TRTC_LLM_API_URL: QWEN }, legacyLlmConfig(TRTC_DEFAULT_SYSTEM_PROMPT, 'qwen-plus', QWEN)],
    ['整段 JSON 覆盖', { TRTC_LLM_CONFIG_JSON: JSON.stringify(override) }, JSON.stringify({ ...override, SystemPrompt: guarded('你是机构服务顾问。') })],
  ]
  const plainBodies = new Map<string, string>()
  for (const [label, patch, expected] of variants) {
    const plain = await withEnv({ ...CLEAN, ...patch }, () => sessionBody(tencent))
    check(`A1 ${label}：没有这个开关时，发给腾讯云的大模型配置与改动前的写法逐字节相同`, llmConfigOf(plain) === expected, llmConfigOf(plain).slice(0, 160))
    for (const value of ['', 'false', 'TRUE', '1', 'yes', 'on', 'true1']) {
      const again = await withEnv({ ...CLEAN, ...patch, ...ON, TRTC_LLM_PROXY_ENABLED: value }, () => sessionBody(tencent))
      check(`A2 ${label}：开关写成 ${JSON.stringify(value)} 时同样逐字节相同，请求体其余部分也没变`, llmConfigOf(again) === expected && stableBody(again) === stableBody(plain))
    }
    plainBodies.set(label, plain)
  }
  const off = await withEnv(CLEAN, () => buildTrtcSessionDelegatedConfigs())
  check('A3 关着时没有转发信息', off.llmProxy === null)
  await withEnv(CLEAN, async () => {
    check('A4 关着时不注册转发控制器', trtcLlmProxyControllers().length === 0)
    const app = await startProxyApp()
    try {
      const reply = await speak(app.origin, [user(SAID.normal)], { authorization: `Bearer ${PROXY_KEY}` })
      check('A5 关着时端点不存在：带着密钥打也是 404', reply.status === 404, String(reply.status))
    } finally { await app.close() }
  })
  const controllers = Reflect.getMetadata(MODULE_METADATA.CONTROLLERS, TrtcModule) as unknown[]
  check('A6 生产模块在开关没开的进程里只有原来的控制器', controllers.length === 1 && controllers[0] === TrtcController)
  const started = capture.text().split('\n').filter((line) => line.includes('AI 会话已启动'))
  check('A7 关着时建会话的日志与以前一样，没有转发的字样', started.length > 0 && started.every((line) => /AI 会话已启动 room=\S+ task=verify-task/u.test(line) && !line.includes('llm=')), started[0] ?? '')
  for (const [label, patch, expected] of variants) {
    const on = await withEnv({ ...CLEAN, ...patch, ...ON }, () => sessionBody(tencent).catch(() => ''))
    check(`A8 ${label}：阳性对照，真的打开就不一样，而且只有大模型配置这一项不一样`, on !== '' && llmConfigOf(on) !== expected
      && stableBody(on).replace(JSON.stringify(llmConfigOf(on)), '') === stableBody(plainBodies.get(label) ?? '').replace(JSON.stringify(expected), ''))
  }
}

// ── [B] 密钥 ─────────────────────────────────────────────────────────────────

async function keyChecks(app: ProxyApp, upstream: FakeUpstream): Promise<void> {
  say('\n[B] 密钥')
  const badConfigs: Array<[string, EnvPatch, string]> = [
    ['没配密钥', { TRTC_LLM_PROXY_KEY: undefined }, 'TRTC_LLM_PROXY_KEY_INVALID'],
    ['密钥只有空白', { TRTC_LLM_PROXY_KEY: '   ' }, 'TRTC_LLM_PROXY_KEY_INVALID'],
    ['密钥太短', { TRTC_LLM_PROXY_KEY: 'too-short' }, 'TRTC_LLM_PROXY_KEY_INVALID'],
    ['密钥中间有空白', { TRTC_LLM_PROXY_KEY: `${PROXY_KEY} ${PROXY_KEY}` }, 'TRTC_LLM_PROXY_KEY_INVALID'],
    ['密钥与模型密钥相同', { TRTC_LLM_PROXY_KEY: MODEL_KEY }, 'TRTC_LLM_PROXY_KEY_REUSED'],
    ['没配公网地址', { KIOSK_PUBLIC_BASE_URL: undefined }, 'TRTC_LLM_PROXY_BASE_URL_INVALID'],
    ['公网地址是 http', { KIOSK_PUBLIC_BASE_URL: 'http://kiosk.verify-example.com' }, 'TRTC_LLM_PROXY_BASE_URL_INVALID'],
    ['公网地址是内网 IP', { KIOSK_PUBLIC_BASE_URL: 'https://10.0.0.8' }, 'TRTC_LLM_PROXY_BASE_URL_INVALID'],
    ['公网地址带账号', { KIOSK_PUBLIC_BASE_URL: 'https://a:b@kiosk.verify-example.com' }, 'TRTC_LLM_PROXY_BASE_URL_INVALID'],
    ['公网地址不是网址', { KIOSK_PUBLIC_BASE_URL: 'kiosk' }, 'TRTC_LLM_PROXY_BASE_URL_INVALID'],
  ]
  for (const [label, patch, code] of badConfigs) {
    const error = await withEnv({ ...CLEAN, ...ON, ...patch }, () => caught(() => trtcLlmProxyControllers()))
    const message = error instanceof Error ? error.message : String(error)
    check(`B1 开着但${label}：模块装配就拒绝（${code}）`, message.startsWith(`${code}:`), message)
    check(`B1b 开着但${label}：报错不回显配置的值`, !message.includes(MODEL_KEY) && !message.includes(PROXY_KEY) && !message.includes('a:b@'))
  }
  check('B1c 阳性对照：配齐时注册一个控制器', (await withEnv({ ...CLEAN, ...ON }, () => trtcLlmProxyControllers())).length === 1)
  const imported = spawnSync(process.execPath, ['-r', '@swc-node/register', '-e', "require('./src/trtc/trtc.module')"], {
    cwd: join(__dirname, '..'), encoding: 'utf8', timeout: 120_000,
    env: { ...process.env, ...ON, TRTC_LLM_PROXY_KEY: '' } as NodeJS.ProcessEnv,
  })
  check('B2 开着没配密钥：生产模块一装载就抛', imported.status !== 0 && imported.stderr.includes('TRTC_LLM_PROXY_KEY_INVALID'), imported.stderr.slice(0, 200))

  upstream.says(ANSWERED.normal)
  const wrong: Array<[string, string | null]> = [
    ['没带密钥', null], ['空的 Bearer', 'Bearer '], ['错的密钥', 'Bearer wrong-key-000000000000000000000000000000'],
    ['只差最后一位', `Bearer ${PROXY_KEY.slice(0, -1)}X`], ['只对前半段', `Bearer ${PROXY_KEY.slice(0, 20)}`], ['后面多一截', `Bearer ${PROXY_KEY}x`],
    ['大小写不同', `Bearer ${PROXY_KEY.toUpperCase()}`], ['不是 Bearer', `Basic ${PROXY_KEY}`], ['没有前缀', PROXY_KEY],
    ['模型密钥', `Bearer ${MODEL_KEY}`], ['对的密钥后面还跟着别的', `Bearer ${PROXY_KEY} extra`],
  ]
  const bodies = new Set<string>()
  const before = upstream.calls.length
  for (const [label, authorization] of wrong) {
    const reply = await speak(app.origin, [user(SAID.normal)], { authorization })
    bodies.add(JSON.stringify(jsonOf<{ error: { code?: string; message?: string } }>(reply.raw).error ?? null))
    check(`B3 ${label}：401`, reply.status === 401, String(reply.status))
  }
  check('B4 各种错法回的是同一个 401，不带任何细节', bodies.size === 1 && !/key|token|bearer|密钥|TRTC/iu.test([...bodies][0] ?? ''), [...bodies].join(' | '))
  const noServerKey: Reply[] = []
  for (const authorization of ['Bearer ', 'Bearer undefined', `Bearer ${PROXY_KEY}`]) {
    noServerKey.push(await withEnv({ TRTC_LLM_PROXY_KEY: undefined }, () => speak(app.origin, [user(SAID.normal)], { authorization })))
  }
  check('B5 服务端密钥缺失时一律 401，没有「没配就放行」', noServerKey.every((reply) => reply.status === 401), noServerKey.map((reply) => reply.status).join(','))
  const closed = await withEnv({ TRTC_LLM_PROXY_ENABLED: 'false' }, () => speak(app.origin, [user(SAID.normal)], { authorization: `Bearer ${PROXY_KEY}` }))
  check('B6 开关被关掉后路由即使还在也是 404', closed.status === 404, String(closed.status))
  check('B7 以上请求一次都没有调到上游', upstream.calls.length === before, `${upstream.calls.length - before}`)
  const ok = await speak(app.origin, [user(SAID.normal)])
  check('B8 阳性对照：密钥对就放行并调到上游', ok.status === 200 && upstream.calls.length === before + 1, String(ok.status))
}

// ── [F] 地址 ─────────────────────────────────────────────────────────────────

async function addressChecks(app: ProxyApp, upstream: FakeUpstream, tencent: FakeTencent): Promise<void> {
  say('\n[F] 地址')
  upstream.says(ANSWERED.normal)
  await withEnv({ KIOSK_PUBLIC_BASE_URL: `${app.origin}/some/page?x=1` }, async () => {
    const raw = await sessionLlmConfig(tencent)
    const config = JSON.parse(raw) as Record<string, unknown>
    check('F1 给腾讯云的地址是我们自己的转发端点，密钥是转发密钥', config['APIUrl'] === `${app.origin}${TRTC_LLM_PROXY_PATH}` && config['APIKey'] === PROXY_KEY, JSON.stringify({ ...config, SystemPrompt: undefined, APIKey: undefined }))
    check('F1b 模型密钥与模型地址不再发给腾讯云', !JSON.stringify(tencent.payloads[tencent.payloads.length - 1]).includes(MODEL_KEY) && !raw.includes(upstream.url))
    check('F1c 协议、历史轮数、流式沿用原配置，提示词仍补齐约束', config['LLMType'] === 'openai' && config['History'] === 5 && config['Streaming'] === true && String(config['SystemPrompt']).includes(DEVICE_FAULT_PROMPT_RULE))
    check('F1d 腾讯云的超时比我们自己最慢的一轮长：失败句一定由我们先给出', config['Timeout'] === 11, String(config['Timeout']))
    // 以腾讯云的身份，拿这份配置里的地址和密钥原样打回来。
    const before = upstream.calls.length
    const response = await fetch(String(config['APIUrl']), {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${String(config['APIKey'])}` },
      body: JSON.stringify({ model: config['Model'], stream: config['Streaming'], messages: [{ role: 'system', content: config['SystemPrompt'] }, user(SAID.normal)] }),
    })
    const spoken = parseStream(await response.text()).spoken
    check('F2 按这份配置打回来能走通整轮', response.status === 200 && spoken === ANSWERED.normal && upstream.calls.length === before + 1, String(response.status))
  })
  await withEnv({ TRTC_LLM_PROXY_TIMEOUT_MS: '20000' }, async () => {
    check('F3 超时调到上限，腾讯云那边仍然更长，且不超过它允许的 50 秒', (JSON.parse(await sessionLlmConfig(tencent)) as { Timeout?: number }).Timeout === 23)
  })
  for (const value of ['0', '-1', '500', '60000', 'abc', '1.5', 'Infinity']) {
    await withEnv({ TRTC_LLM_PROXY_TIMEOUT_MS: value }, async () => {
      check(`F3b 超时写成 ${JSON.stringify(value)} 回落默认`, (JSON.parse(await sessionLlmConfig(tencent)) as { Timeout?: number }).Timeout === 11)
    })
  }
  const overrideJson = JSON.stringify({
    LLMType: 'openai', Model: 'qwen-plus', APIKey: MODEL_KEY, APIUrl: upstream.url, SystemPrompt: '你是机构服务顾问。', History: 3, Streaming: false,
    ExtraBody: { enable_thinking: false }, MetaInfo: { trace: 't' }, UserMessages: [{ Role: 'user', Content: '帮我整理简历。' }], Timeout: 3,
  })
  await withEnv({ TRTC_LLM_CONFIG_JSON: overrideJson }, async () => {
    const config = JSON.parse(await sessionLlmConfig(tencent)) as Record<string, unknown>
    check('F4 整段 JSON 覆盖也一样改成转发：多余字段不再交给腾讯云', JSON.stringify(Object.keys(config).sort()) === JSON.stringify(['APIKey', 'APIUrl', 'History', 'LLMType', 'Model', 'Streaming', 'SystemPrompt', 'Timeout', 'UserMessages'])
      && config['APIKey'] === PROXY_KEY && String(config['APIUrl']).endsWith(TRTC_LLM_PROXY_PATH) && config['Timeout'] === 11 && config['History'] === 3, Object.keys(config).join(','))
  })

  const direct = await withEnv(CLEAN, () => buildTrtcSessionDelegatedConfigs())
  const proxied = buildTrtcSessionDelegatedConfigs()
  const rejected = async (fn: () => void) => (await caught(fn) as Error | null)?.name === 'AiEndpointNotAllowedError'
  check('F5 阳性对照：转发配置过地址核对', !(await rejected(() => assertTrtcDelegatedEndpoints(proxied.llmConfig, proxied.ttsConfig, proxied.llmProxy))))
  check('F5b 开着转发时，直连配置过不了核对（不会把会话建成绕过检查的直连）', await rejected(() => assertTrtcDelegatedEndpoints(direct.llmConfig, direct.ttsConfig, proxied.llmProxy)))
  check('F5c 夹带第二个地址过不了', await rejected(() => assertTrtcDelegatedEndpoints(JSON.stringify({ ...JSON.parse(proxied.llmConfig) as object, APIBaseUrl: 'https://api.deepseek.com' }), proxied.ttsConfig, proxied.llmProxy)))
  check('F5d 同域名下的别的路径过不了', await rejected(() => assertTrtcDelegatedEndpoints(proxied.llmConfig.replace(TRTC_LLM_PROXY_PATH, '/api/v1/other'), proxied.ttsConfig, proxied.llmProxy)))
  check('F5e 没开转发时，我们自己的域名不在白名单里', await rejected(() => assertTrtcDelegatedEndpoints(proxied.llmConfig, proxied.ttsConfig)))

  const access = { paidAiRefusal: async () => null }
  const llm = { getConfig: () => ({ enabled: true }) as never }
  for (const [label, patch] of [
    ['公网地址没配', { KIOSK_PUBLIC_BASE_URL: undefined }], ['公网地址是 http', { KIOSK_PUBLIC_BASE_URL: 'http://kiosk.verify-example.com' }],
    ['上游不在出站白名单', { TRTC_LLM_API_URL: 'https://api.openai.com/v1/chat/completions' }],
    ['生产里公网地址指向本机', { NODE_ENV: 'production', KIOSK_PUBLIC_BASE_URL: 'http://127.0.0.1:3010', TRTC_LLM_API_URL: 'https://api.deepseek.com/v1/chat/completions', AI_PROVIDER: 'llm', AIGC_CONTENT_PRODUCER: '示例信息技术有限公司' }],
    ['整段覆盖不是 JSON', { TRTC_LLM_CONFIG_JSON: 'not-json' }],
  ] as Array<[string, EnvPatch]>) {
    await withEnv(patch, async () => {
      const before = tencent.payloads.length
      const error = await caught(() => new TrtcService(registry).startSession('verify_user'))
      const code = error instanceof ServiceUnavailableException ? (error.getResponse() as { error?: { code?: string } }).error?.code : String(error)
      check(`F6 ${label}：不建会话（503），没有请求腾讯云`, code === 'AI_ENDPOINT_NOT_ALLOWED' && tencent.payloads.length === before, String(code))
      check(`F6b ${label}：能力表同样说不可用`, (await digitalHumanVerdict(access, llm)).refusal !== null)
    })
  }
  check('F7 阳性对照：配齐时能力表说可用', (await digitalHumanVerdict(access, llm)).refusal === null)
}

// ── [H] 日志与落库 ───────────────────────────────────────────────────────────

async function privacyChecks(app: ProxyApp, upstream: FakeUpstream, capture: OutputCapture, rows: AiUsageRow[], blocks: SafetyBlockRecord[]): Promise<void> {
  say('\n[H] 日志与落库')
  upstream.says(ANSWERED.normal)
  await speak(app.origin, [user(SAID.withPhone)], { taskId: TASK_ID })
  // 报文本身就坏了：解析失败的报错里不许带出正文。
  const malformed = await fetch(`${app.origin}${TRTC_LLM_PROXY_PATH}`, {
    method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${PROXY_KEY}` }, body: `{"messages":[{"role":"user","content":"${SAID.normal}`,
  })
  const malformedText = await malformed.text()
  check('H0 报文坏了：400，响应里没有正文', malformed.status === 400 && secretsIn(malformedText).length === 0, malformedText.slice(0, 160))
  await flushAiUsageMeter()
  const logs = capture.text()
  check('H1 全程捕获到的输出里没有用户的话、模型的话、上游报错、密钥、任务号', secretsIn(logs).length === 0, secretsIn(logs).join(' | '))
  const digest = createHash('sha256').update(TASK_ID).digest('hex').slice(0, 12)
  check('H2 阳性对照：确实打了结构化日志，会话只记摘要', new RegExp(`TRTC_LLM_PROXY result=passed session=${digest} durationMs=\\d+ total=\\d+`, 'u').test(logs))
  check('H2c 开着时建的会话，日志里认得出来', /AI 会话已启动 room=\S+ task=verify-task llm=proxy/u.test(logs))
  // [B] 里一共拒了十来次，都在 50 次以内：只有第一次留一行，原因是分类，不是带来的值。
  const denied = [...logs.matchAll(/TRTC_LLM_PROXY_DENIED reason=([a-z_]+) total=(\d+)/gu)].map((match) => `${match[1]}:${match[2]}`)
  check('H2b 密钥不对在日志里看得见，但不刷屏', JSON.stringify(denied) === JSON.stringify(['missing:1']), denied.join(','))
  for (const outcome of ['passed', 'input_blocked', 'output_blocked', 'timeout', 'upstream_error', 'internal_error', 'busy', 'refused', 'invalid', 'aborted']) {
    const totals = [...logs.matchAll(new RegExp(`TRTC_LLM_PROXY result=${outcome} session=(?:none|[0-9a-f]{12}) durationMs=\\d+ total=(\\d+)`, 'gu'))].map((match) => Number(match[1]))
    check(`H3 分类 ${outcome} 有记录，计数从 1 连续累加`, totals.length > 0 && totals.every((total, index) => total === index + 1), totals.slice(0, 5).join(','))
  }
  // Nest 的日志尾部带颜色控制符（ESC 开头），从那里截断再看正文。
  const lines = [...logs.matchAll(/TRTC_LLM_PROXY (.*)/gu)].map((match) => match[1]!.split(String.fromCharCode(27))[0]!.trim())
  const extra = lines.filter((line) => !/^result=[a-z_]+ session=(?:none|[0-9a-f]{12}) durationMs=\d+ total=\d+$/u.test(line))
  check('H4 每一行只有这四项：分类、会话摘要、耗时、累计', lines.length > 0 && extra.length === 0, extra[0] ?? '')
  check('H5 上游调用照常计量，记在数字人名下', rows.length > 0 && rows.every((row) => row.featureKey === 'digital_human') && rows.some((row) => row.status === 'ok' && row.promptTokens === 12), `${rows.length}`)
  check('H5b 计量行里没有对话内容', secretsIn(JSON.stringify(rows)).length === 0)
  check('H6 内容拦截照常留痕（输入、输出两侧），只有五个字段', ['input', 'output'].every((position) => blocks.some((block) => block.position === position && block.feature === 'digital_human'))
    && blocks.every((block) => JSON.stringify(Object.keys(block).sort()) === JSON.stringify(['category', 'feature', 'position', 'terminalCode', 'time'])), `${blocks.length}`)
  check('H6b 拦截记录里没有对话内容', secretsIn(JSON.stringify(blocks)).length === 0)
}

// ── [I] 真实入口 ─────────────────────────────────────────────────────────────

async function realEntryChecks(upstream: FakeUpstream): Promise<void> {
  say('\n[I] 真实入口 src/main.ts')
  const childEnv = (patch: EnvPatch) => Object.fromEntries(Object.entries({ ...CLEAN, ...patch }).map(([key, value]) => [key, value ?? ''])) as Record<string, string>
  const path = '/trtc/llm/chat/completions'
  const turn = { messages: [user(SAID.normal)], stream: true }

  const off = await bootApp(childEnv({}), 120_000)
  try {
    check('I0 关着：照常启动', off.listening, off.output().slice(-300))
    if (off.listening) check('I1 关着：端点 404', (await probe(off.port, path, { method: 'POST', token: PROXY_KEY, body: turn })).status === 404)
  } finally { await off.stop() }

  const noKey = await bootApp(childEnv({ ...ON, TRTC_LLM_PROXY_KEY: undefined }), 120_000)
  try {
    check('I2 开着没配密钥：进程起不来，端口没有监听', !noKey.listening && noKey.output().includes('TRTC_LLM_PROXY_KEY_INVALID') && noKey.child.exitCode !== 0, noKey.output().slice(-300))
  } finally { await noKey.stop() }

  upstream.says(ANSWERED.normal)
  const before = upstream.calls.length
  const on = await bootApp(childEnv({ ...ON, TRTC_LLM_API_URL: upstream.url, TRTC_LLM_TYPE: 'openai', TRTC_LLM_MODEL: 'deepseek-v4-flash', AI_PAUSED: 'on' }), 120_000)
  try {
    check('I3 开着且配齐：照常启动', on.listening, on.output().slice(-300))
    if (on.listening) {
      check('I4 没带密钥：401', (await probe(on.port, path, { method: 'POST', body: turn })).status === 401)
      const reply = await probe(on.port, path, { method: 'POST', token: PROXY_KEY, body: turn })
      check('I5 真实装配里 AI 暂停对语音生效：念现有提示句，不调上游', reply.status === 200 && parseStream(reply.raw).spoken === PAUSED.message && upstream.calls.length === before, `${reply.status} ${reply.raw.slice(0, 200)}`)
      check('I6 真实入口的日志里没有用户的话与密钥', secretsIn(on.output()).length === 0 && on.output().includes('TRTC_LLM_PROXY result=refused'), secretsIn(on.output()).join(' | '))
    }
  } finally { await on.stop() }
}

async function main(): Promise<void> {
  const rows: AiUsageRow[] = []
  const blocks: SafetyBlockRecord[] = []
  const unregister = registerAiUsageSink({ persist: async (row) => { rows.push(row) } })
  registerSafetyBlockSink(async (record) => { blocks.push(record) })
  const upstream = await startFakeUpstream()
  const tencent = installFakeTencent()
  const capture = new OutputCapture()
  capture.start()
  try {
    await offChecks(tencent, capture)
    await withEnv({ ...CLEAN, ...ON, TRTC_LLM_API_URL: upstream.url }, async () => {
      const app = await startProxyApp()
      try {
        await keyChecks(app, upstream)
        await inputChecks(app, upstream)
        await outputChecks(app, upstream)
        await concurrencyChecks(app, upstream)
        await addressChecks(app, upstream, tencent)
        await pauseChecks(app, upstream)
        await privacyChecks(app, upstream, capture, rows, blocks)
      } finally { await app.close() }
    })
    tencent.restore()
    await realEntryChecks(upstream)
  } finally {
    capture.stop()
    tencent.restore()
    unregister()
    registerSafetyBlockSink(null)
    await upstream.close()
  }
}

/** 断言条数下限：防「跑了一半就宣布通过」。 */
const MIN_CHECKS = 200

main()
  .then(() => {
    clearTimeout(watchdog)
    const ok = tally.failures.length === 0 && tally.passed >= MIN_CHECKS
    say(`\n${ok ? 'PASSED' : 'FAILED'}  verify:trtc-llm-proxy  通过 ${tally.passed} 条，失败 ${tally.failures.length} 条`)
    for (const failure of tally.failures) say(`  - ${failure}`)
    process.exit(ok ? 0 : 1)
  })
  .catch((error: unknown) => {
    clearTimeout(watchdog)
    say(`\nFAILED  门禁异常中止：${error instanceof Error ? error.stack ?? error.message : String(error)}`)
    process.exit(1)
  })
