/**
 * 生产运行时启动门禁（fail-closed）。
 *
 * 集中校验 NODE_ENV=production 时的安全底线，启动期一次性断言，缺一即拒启动：
 *   - JWT_SECRET 必须存在且长度 >= 16（杜绝不安全回退签密钥）
 *   - FILE_STORAGE_DRIVER 必须为 cos（生产不得回退本地磁盘存储，合规要求落 COS）
 *   - DATABASE_URL 不得为 file: SQLite（委托 assertRuntimeDatabaseAllowed，与现有
 *     verify:production-db-guard 共用同一判定，避免双份口径漂移）
 *   - REDIS_URL 必须存在（会员会话、队列、幂等和防重放依赖 Redis）
 *   - SMS_PROVIDER 必须为 tencent，且腾讯短信生产参数齐全（生产不得日志打印验证码）
 *   - FILE_SIGNING_SECRET / SECRET_ENCRYPTION_KEY / PAYMENT_SESSION_SECRET /
 *     TERMINAL_ADMIN_SECRET / TERMINAL_ACTION_TOKEN_SECRET 必须存在、
 *     长度 >= 32，且不得使用 .env.example 的样值前缀（dev- / test- / replace-with- 等）
 *   - JWT_SECRET 同样拒绝样值前缀（长度门槛仍是 16）
 *   - PAYMENT_PROVIDER 不得含 sandbox（生产禁止沙箱支付通道；wechat/alipay 真实渠道
 *     由 Provider 工厂启动期校验凭证齐全，缺一拒启动）
 *   - PRINT_REQUIRE_PII_SCAN 必须为 true（用户原始材料未完成隐私检查与逐项裁决时，
 *     生产环境不得创建打印任务）
 *   - PRINT_SCAN_CAPABILITY_MODE 必须显式声明 managed|strict（Task 11：打印扫描能力开关
 *     是每终端 × 能力键的 DB 配置，未配置行在 managed 模式放行既有闭环、strict 模式
 *     fail-closed 拒绝；选哪种是显式部署决策，生产不允许沉默缺省）
 *   - TRUST_PROXY_HOPS 必须显式声明 1..9（nginx 等反代可信跳数；禁止 true/false）
 *   - TERMINAL_LEGACY_REGISTER_ENABLED 必须显式为 false（新设备只允许 Admin 预创建
 *     + 一次性绑定码激活；共享 adminSecret 旧注册面不得在生产开放）
 *   - TERMINAL_PLANNED_PROVISIONING_ENABLED 必须显式声明 true|false；滚动部署第一阶段保持
 *     false，所有 API 实例升级且旧 binary 退出后再切 true
 *   - 中文 PDF 字体必须可由 PDFKit 实际注册；生产缺失即拒绝启动
 *   - 招聘锁（只在生产生效）：部署归属认不出按我方云；我方云打开
 *     RECRUITMENT_CONTENT_HOSTING_ENABLED 即拒绝启动
 *     （PRODUCTION_RECRUITMENT_HOSTING_LOCKED）；客户私有化部署打开时必须同时填写
 *     RECRUITMENT_OPERATOR_NAME 与 RECRUITMENT_OPERATOR_LICENSE_NO
 *     （PRODUCTION_RECRUITMENT_OPERATOR_SELF_REPORT_MISSING）。
 *     RECRUITMENT_OPERATOR_CREDENTIAL_TYPE 没设或空值按 hr_service_license；
 *     写成 hr_service_license / public_employment_registration 以外的值时拒绝启动
 *     （PRODUCTION_RECRUITMENT_OPERATOR_CREDENTIAL_TYPE_INVALID），报错不回显该值。
 *   - 数字人语音转发 TRTC_LLM_PROXY_ENABLED（默认关）：只许不写 / true / false；为 true 时
 *     TRTC_LLM_PROXY_KEY 必须合格且不是样值、不与模型密钥相同，KIOSK_PUBLIC_BASE_URL 必须是公网 https 域名。
 *     否则拒绝启动 —— 开着却没配齐，会话要么建不起来，要么以为有检查其实没有。
 *
 * AI 类配置**不在此列**（2026-09-29 F-11）：OCR_PROVIDER / 百度 OCR 密钥、AI_PROVIDER / 大模型密钥、
 * AIGC_CONTENT_PRODUCER 缺失或不合法时不再拒启动 —— 那会让打印、扫描、支付、两个后台跟着停。
 * 现在只把 AI 登记为降级（判定见 ai-platform-config.ts，登记与影响面声明见
 * common/boot/ai-platform-degradation.ts），AI 路由如实返回 503，绝不回退 mock。
 * 本函数照常评估它们并放进返回值，由 main.ts 登记到 /health。
 *
 * 非生产环境一律放行：开发 / CI 用本地 SQLite + local 存储 + 测试密钥，不受此门禁约束。
 */
import { assertRuntimeDatabaseAllowed } from '../prisma/create-client'
import { probeCjkFont, type CjkFontProbeResult } from '../common/pdf/cjk-font'
import {
  evaluateRecruitmentLock,
  recruitmentLockProductionError,
  type RecruitmentLockEnv,
} from '../recruitment-hosting/deployment-ownership'
import { trtcLlmProxyEnabled, trtcLlmProxyKey, trtcLlmProxyStartupError, trtcLlmProxySwitchError } from '../trtc/trtc-llm-proxy.config'
import { evaluateAiPlatform, type AiPlatformState } from './ai-platform-config'
import { assertProductionTrustProxyHops } from './trust-proxy'

export interface ProductionRuntimeEnv {
  NODE_ENV?: string
  JWT_SECRET?: string
  FILE_SIGNING_SECRET?: string
  SECRET_ENCRYPTION_KEY?: string
  FILE_STORAGE_DRIVER?: string
  DATABASE_URL?: string
  REDIS_URL?: string
  SMS_PROVIDER?: string
  TENCENT_SMS_SECRET_ID?: string
  TENCENT_SMS_SECRET_KEY?: string
  TENCENT_SMS_SDK_APP_ID?: string
  TENCENT_SMS_SIGN_NAME?: string
  TENCENT_SMS_TEMPLATE_ID?: string
  OCR_PROVIDER?: string
  BAIDU_OCR_API_KEY?: string
  BAIDU_OCR_SECRET_KEY?: string
  AI_PROVIDER?: string
  AI_LLM_API_KEY?: string
  TRTC_LLM_API_KEY?: string
  AIGC_CONTENT_PRODUCER?: string
  PAYMENT_SESSION_SECRET?: string
  TERMINAL_ADMIN_SECRET?: string
  TERMINAL_ACTION_TOKEN_SECRET?: string
  PAYMENT_PROVIDER?: string
  PRINT_REQUIRE_PII_SCAN?: string
  PRINT_REQUIRE_PRINTER_ONLINE?: string
  PRINT_SCAN_CAPABILITY_MODE?: string
  TRUST_PROXY_HOPS?: string
  TERMINAL_LEGACY_REGISTER_ENABLED?: string
  TERMINAL_PLANNED_PROVISIONING_ENABLED?: string
  DEPLOYMENT_OWNERSHIP?: string
  RECRUITMENT_CONTENT_HOSTING_ENABLED?: string
  RECRUITMENT_OPERATOR_NAME?: string
  RECRUITMENT_OPERATOR_LICENSE_NO?: string
  RECRUITMENT_OPERATOR_CREDENTIAL_TYPE?: string
  WECHAT_MINIAPP_APPID?: string
  WECHAT_MINIAPP_APPSECRET?: string
  WECHAT_MINIAPP_VPAY_OFFER_ID?: string
  WECHAT_MINIAPP_VPAY_APP_KEY?: string
  WECHAT_MINIAPP_VPAY_SANDBOX_APP_KEY?: string
  WECHAT_MINIAPP_VPAY_ENV?: string
  WECHAT_MINIAPP_MESSAGE_TOKEN?: string
  WECHAT_MINIAPP_MESSAGE_ENCODING_AES_KEY?: string
  TRTC_LLM_PROXY_ENABLED?: string
  TRTC_LLM_PROXY_KEY?: string
  KIOSK_PUBLIC_BASE_URL?: string
}

const MIN_JWT_SECRET_LENGTH = 16
const MIN_PAYMENT_SESSION_SECRET_LENGTH = 32
/** 文件签名与 pepper 类密钥的最低长度，与各调用点（signing.ts / phone-identity.ts）保持一致。 */
const MIN_LONG_SECRET_LENGTH = 32

/**
 * `.env.example` 的样值刻意做得「能本地跑」，于是长度校验一律放行 ——
 * 这正是照抄示例就能起一个用公开密钥签 JWT / 做 pepper 的生产实例的原因。
 * 因此除长度外还要拒绝样值本身的标记；示例文件里所有可跑密钥必须带这些前缀之一。
 */
const SAMPLE_SECRET_MARKERS = ['dev-only-', 'dev-', 'test-', 'replace-with-', 'change-me'] as const

function assertNotSampleSecret(name: string, value: string): void {
  const lowered = value.toLowerCase()
  const hit = SAMPLE_SECRET_MARKERS.find((marker) => lowered.startsWith(marker))
  if (hit) {
    throw new Error(
      `PRODUCTION_SAMPLE_SECRET_FORBIDDEN: NODE_ENV=production 时 ${name} 不得使用 .env.example 的样值（以 "${hit}" 开头）`,
    )
  }
}
const REQUIRED_TENCENT_SMS_KEYS = [
  'TENCENT_SMS_SECRET_ID',
  'TENCENT_SMS_SECRET_KEY',
  'TENCENT_SMS_SDK_APP_ID',
  'TENCENT_SMS_SIGN_NAME',
  'TENCENT_SMS_TEMPLATE_ID',
] as const

function hasValue(value: string | undefined): boolean {
  return Boolean(value?.trim())
}

export interface ProductionRuntimeGateReport {
  /** AI 类配置的开通状态。生产缺失时只降级 AI（main.ts 登记到 /health），不拒启动。 */
  aiPlatform: AiPlatformState
}

export function assertProductionRuntimeGates(
  env: ProductionRuntimeEnv = process.env,
  cjkFontProbe: CjkFontProbeResult = probeCjkFont(),
): ProductionRuntimeGateReport {
  const nodeEnv = env.NODE_ENV
  if (nodeEnv !== 'production' && !cjkFontProbe.ok) {
    console.warn(
      `[WARN] CJK_FONT_MISSING: 非生产环境未找到可用中文字体；PDF 导出将失败。tried=${cjkFontProbe.tried.join(',')}`,
    )
  }
  if (nodeEnv !== 'production') return { aiPlatform: evaluateAiPlatform(env) }

  // 招聘锁只在生产拒绝启动。判断托管开没开走 evaluateRecruitmentLock，
  // 不在这里写 env 与 'true' 的比较（同步门禁用那种形态抽「必须为 true」的键）。
  const recruitmentLockError = recruitmentLockProductionError(
    evaluateRecruitmentLock(env as RecruitmentLockEnv).verdict,
  )
  if (recruitmentLockError) throw recruitmentLockError

  if (!cjkFontProbe.ok) {
    throw new Error(
      `PRODUCTION_CJK_FONT_MISSING: NODE_ENV=production 时必须安装可用中文字体；tried=${cjkFontProbe.tried.join(',')}`,
    )
  }

  const jwtSecret = env.JWT_SECRET
  if (!jwtSecret || jwtSecret.length < MIN_JWT_SECRET_LENGTH) {
    throw new Error(
      `PRODUCTION_JWT_SECRET_INVALID: NODE_ENV=production 时 JWT_SECRET 必须存在且长度 >= ${MIN_JWT_SECRET_LENGTH} 字符`,
    )
  }
  assertNotSampleSecret('JWT_SECRET', jwtSecret)

  // FILE_SIGNING_SECRET / SECRET_ENCRYPTION_KEY 此前只在各自调用点查长度，没进集中门禁。
  // 而 .env.example 给的样值**刚好超过阈值**，长度校验一律放行 —— 照抄进生产，
  // 文件签名和手机号/邮箱 hash 的 pepper 就是一个公开在仓库里的字符串。
  // （SECRET_ENCRYPTION_KEY 同时是 phone-identity.ts:26 的 pepper 与 LLM apiKey 的加密密钥。）
  const fileSigningSecret = env.FILE_SIGNING_SECRET
  if (!fileSigningSecret || fileSigningSecret.length < MIN_LONG_SECRET_LENGTH) {
    throw new Error(
      `PRODUCTION_FILE_SIGNING_SECRET_INVALID: NODE_ENV=production 时 FILE_SIGNING_SECRET 必须存在且长度 >= ${MIN_LONG_SECRET_LENGTH} 字符`,
    )
  }
  assertNotSampleSecret('FILE_SIGNING_SECRET', fileSigningSecret)

  const secretEncryptionKey = env.SECRET_ENCRYPTION_KEY
  if (!secretEncryptionKey || secretEncryptionKey.length < MIN_LONG_SECRET_LENGTH) {
    throw new Error(
      `PRODUCTION_SECRET_ENCRYPTION_KEY_INVALID: NODE_ENV=production 时 SECRET_ENCRYPTION_KEY 必须存在且长度 >= ${MIN_LONG_SECRET_LENGTH} 字符`,
    )
  }
  assertNotSampleSecret('SECRET_ENCRYPTION_KEY', secretEncryptionKey)

  const driver = env.FILE_STORAGE_DRIVER?.trim()
  if (driver !== 'cos') {
    throw new Error(
      `PRODUCTION_FILE_STORAGE_DRIVER_NOT_COS: NODE_ENV=production 时 FILE_STORAGE_DRIVER 必须为 cos（当前: ${driver || '未设置'}）`,
    )
  }

  const databaseUrl = env.DATABASE_URL
  if (!databaseUrl) {
    throw new Error(
      'PRODUCTION_DATABASE_URL_MISSING: NODE_ENV=production 时 DATABASE_URL 必须配置',
    )
  }
  assertRuntimeDatabaseAllowed(databaseUrl, nodeEnv)

  if (!hasValue(env.REDIS_URL)) {
    throw new Error(
      'PRODUCTION_REDIS_URL_MISSING: NODE_ENV=production 时 REDIS_URL 必须配置',
    )
  }

  const smsProvider = env.SMS_PROVIDER?.trim().toLowerCase()
  if (smsProvider !== 'tencent') {
    throw new Error(
      `PRODUCTION_SMS_PROVIDER_NOT_TENCENT: NODE_ENV=production 时 SMS_PROVIDER 必须为 tencent（当前: ${smsProvider || '未设置'}）`,
    )
  }
  const missingSmsKeys = REQUIRED_TENCENT_SMS_KEYS.filter((key) => !hasValue(env[key]))
  if (missingSmsKeys.length > 0) {
    throw new Error(
      `PRODUCTION_TENCENT_SMS_CONFIG_MISSING: SMS_PROVIDER=tencent 时必须配置 ${missingSmsKeys.join(', ')}`,
    )
  }

  // OCR / AI_PROVIDER / 大模型密钥 / AIGC_CONTENT_PRODUCER 曾在这里逐项 throw（拒启动）。
  // 2026-09-29 起改为只降级 AI：判定挪到 ai-platform-config.ts，本函数末尾随返回值带出，
  // 由 main.ts 登记到 /health。AIGC 的「不出产品名做生产方的 AI 文件」由
  // common/pdf/aigc-label.ts 写标识处 fail-closed 兜住。后面的密钥与部署开关一律照旧拒启动。

  const paymentSessionSecret = env.PAYMENT_SESSION_SECRET
  if (!paymentSessionSecret || paymentSessionSecret.length < MIN_PAYMENT_SESSION_SECRET_LENGTH) {
    throw new Error(
      `PRODUCTION_PAYMENT_SESSION_SECRET_INVALID: NODE_ENV=production 时 PAYMENT_SESSION_SECRET 必须存在且长度 >= ${MIN_PAYMENT_SESSION_SECRET_LENGTH} 字符`,
    )
  }
  // 与 JWT / 文件签名 / pepper 同类：.env.example 的
  // `dev-payment-session-secret-replace-in-prod-min-32-chars` 正好 55 字符，
  // 只查长度会放行。漏掉这一行，照抄示例就能用仓库里的公开串签支付会话。
  assertNotSampleSecret('PAYMENT_SESSION_SECRET', paymentSessionSecret)

  // 终端 Agent 管理凭证与动作令牌签名密钥：terminals-agent.service.ts 在模块加载期
  // requireEnv，缺了起不来；但 .env.example 的 replace-with- 样值刚好超过 32，
  // 只查「非空」会放行照抄。与 FILE_SIGNING_SECRET 同一套长度 + 样值前缀门禁。
  const terminalAdminSecret = env.TERMINAL_ADMIN_SECRET
  if (!terminalAdminSecret || terminalAdminSecret.length < MIN_LONG_SECRET_LENGTH) {
    throw new Error(
      `PRODUCTION_TERMINAL_ADMIN_SECRET_INVALID: NODE_ENV=production 时 TERMINAL_ADMIN_SECRET 必须存在且长度 >= ${MIN_LONG_SECRET_LENGTH} 字符`,
    )
  }
  assertNotSampleSecret('TERMINAL_ADMIN_SECRET', terminalAdminSecret)

  const terminalActionTokenSecret = env.TERMINAL_ACTION_TOKEN_SECRET
  if (!terminalActionTokenSecret || terminalActionTokenSecret.length < MIN_LONG_SECRET_LENGTH) {
    throw new Error(
      `PRODUCTION_TERMINAL_ACTION_TOKEN_SECRET_INVALID: NODE_ENV=production 时 TERMINAL_ACTION_TOKEN_SECRET 必须存在且长度 >= ${MIN_LONG_SECRET_LENGTH} 字符`,
    )
  }
  assertNotSampleSecret('TERMINAL_ACTION_TOKEN_SECRET', terminalActionTokenSecret)

  // C5-2/C5-6：生产禁止沙箱支付通道（测试通道绝不能在生产入账）。未设置/disabled = 线上支付关闭，放行；
  // wechat / alipay（可逗号并列）为 C5-6 真实渠道，凭证齐全性由 Provider 工厂启动期校验（fail-closed）。
  const paymentProvider = env.PAYMENT_PROVIDER?.trim().toLowerCase() ?? ''
  const paymentChannels = paymentProvider && paymentProvider !== 'disabled'
    ? paymentProvider.split(',').map((s) => s.trim()).filter(Boolean)
    : []
  if (paymentChannels.includes('sandbox')) {
    throw new Error(
      'PRODUCTION_PAYMENT_PROVIDER_SANDBOX_FORBIDDEN: NODE_ENV=production 时 PAYMENT_PROVIDER 不得含 sandbox（生产只允许 disabled / wechat / alipay）',
    )
  }
  // 先付后印不再是部署开关：claim 只领 payStatus='paid' 的任务，写死在
  // terminals-agent.service.ts 的 claimableWhere 里，任何环境都无法关闭。
  // 原 PRINT_REQUIRE_PAID_BEFORE_CLAIM 及其两条启动校验已随开关一并删除。

  // 商用隐私底线：生产环境不保留“只审计、不拦截”的观察模式。
  // 必须与 print-jobs.service.ts 的精确 `=== 'true'` 判定一致，避免带空格或大小写
  // 变体通过启动门禁、运行时却仍走 bypass。
  if (env.PRINT_REQUIRE_PII_SCAN !== 'true') {
    throw new Error(
      'PRODUCTION_PRINT_PII_SCAN_REQUIRED: NODE_ENV=production 时 PRINT_REQUIRE_PII_SCAN 必须显式为 true（用户原始材料未完成隐私检查不得建打印任务）',
    )
  }

  // 商用资损底线：打印机离线 / 缺纸 / 故障时不得建单收款（PRT-03）。判定在
  // terminals/printer-availability.ts，同样用精确 `=== 'true'`。默认关闭只为本地与 CI
  // 的无心跳夹具，生产必须显式打开。
  if (env.PRINT_REQUIRE_PRINTER_ONLINE !== 'true') {
    throw new Error(
      'PRODUCTION_PRINT_PRINTER_ONLINE_REQUIRED: NODE_ENV=production 时 PRINT_REQUIRE_PRINTER_ONLINE 必须显式为 true（打印机离线、缺纸或故障时不得建单收款）',
    )
  }

  // Task 11：print-scan feature gate 配置模式必须显式声明。能力开关是每终端 × 能力键
  // 的 DB 配置（TerminalCapability），未配置行的语义由本 env 决定：
  //   managed = 未配置行放行既有已验证闭环（管理员按需接管）
  //   strict  = 未配置行 fail-closed 拒绝（全部能力必须显式验收后配置）
  // 生产沉默缺省会让"能力开关是否接管"变成隐式状态，必须显式决策。
  const capabilityMode = env.PRINT_SCAN_CAPABILITY_MODE?.trim().toLowerCase()
  if (capabilityMode !== 'managed' && capabilityMode !== 'strict') {
    throw new Error(
      'PRODUCTION_PRINT_SCAN_CAPABILITY_MODE_UNDECLARED: NODE_ENV=production 时必须显式设置 PRINT_SCAN_CAPABILITY_MODE=managed|strict（print-scan 能力开关未配置行的放行/拒绝语义必须是显式部署决策）',
    )
  }

  // 反代可信跳数：生产必须显式声明，禁止 trust proxy=true。
  assertProductionTrustProxyHops(env)

  if (env.TERMINAL_LEGACY_REGISTER_ENABLED?.trim().toLowerCase() !== 'false') {
    throw new Error(
      'PRODUCTION_TERMINAL_LEGACY_REGISTER_FORBIDDEN: NODE_ENV=production 时 TERMINAL_LEGACY_REGISTER_ENABLED 必须显式为 false（新设备只允许 Admin 预创建 + 一次性绑定码激活）',
    )
  }
  const plannedProvisioning = env.TERMINAL_PLANNED_PROVISIONING_ENABLED?.trim().toLowerCase()
  if (plannedProvisioning !== 'true' && plannedProvisioning !== 'false') {
    throw new Error(
      'PRODUCTION_TERMINAL_PLANNED_PROVISIONING_UNDECLARED: NODE_ENV=production 时 TERMINAL_PLANNED_PROVISIONING_ENABLED 必须显式为 true|false（滚动部署阶段必须保持 false，全实例升级后才切 true）',
    )
  }

  // 数字人语音转发：默认关，没开的环境这里什么都不做。开着却没配齐就拒绝启动。
  // 判定在 trtc/trtc-llm-proxy.config.ts（建会话、转发端点、这里同一份）；不在本文件写
  // env 与 'true' 的比较，理由同上面的招聘锁。
  const trtcLlmProxyError = trtcLlmProxySwitchError(env) ?? trtcLlmProxyStartupError(env)
  if (trtcLlmProxyError) throw trtcLlmProxyError
  if (trtcLlmProxyEnabled(env)) assertNotSampleSecret('TRTC_LLM_PROXY_KEY', trtcLlmProxyKey(env))

  // 走到这里说明非 AI 的底线全部满足。AI 类配置只评估、不拒启动（F-11）。
  // 小程序虚拟支付也不在这里拒启动：开关开着但变量缺失、或生产配了沙箱 env，
  // 只在下单时把功能失败关闭。缺配置不能把打印和后台一起打停。
  return { aiPlatform: evaluateAiPlatform(env) }
}

export type MiniappVirtualPayBlock = 'env_missing' | 'env_invalid' | 'sandbox_in_production'

export interface MiniappVirtualPayRuntime {
  ready: boolean
  block: MiniappVirtualPayBlock | null
  /** 0 现网 / 1 沙箱。没配成这两值时为 null。 */
  env: 0 | 1 | null
  offerId: string | null
  /** 按 env 选出的 AppKey。没就绪时不把密钥带出去。 */
  appKey: string | null
  appId: string | null
  messageToken: string | null
  encodingAesKey: string | null
}

function trimmedEnv(value: string | undefined): string {
  return value?.trim() ?? ''
}

/** EncodingAESKey 是 43 位，补一个 '=' 后 base64 解码必须是 32 字节。 */
function encodingAesKeyOk(value: string): boolean {
  if (value.length !== 43) return false
  const key = Buffer.from(`${value}=`, 'base64')
  return key.length === 32
}

/** 按订单自身的 env（0 现网 / 1 沙箱）选对应环境的 AppKey。绝不拿另一环境的键代签。 */
export function resolveMiniappVirtualPayAppKeyForEnv(
  orderEnv: number,
  env: ProductionRuntimeEnv = process.env,
): string | null {
  if (orderEnv === 0) return trimmedEnv(env.WECHAT_MINIAPP_VPAY_APP_KEY) || null
  if (orderEnv === 1) return trimmedEnv(env.WECHAT_MINIAPP_VPAY_SANDBOX_APP_KEY) || null
  return null
}

/**
 * 虚拟支付能不能调微信。不抛异常，也不看数据库开关。
 * 生产用沙箱（env=1）或任一变量缺失，都是功能失败关闭。
 */
export function evaluateMiniappVirtualPayRuntime(
  env: ProductionRuntimeEnv = process.env,
): MiniappVirtualPayRuntime {
  const offerId = trimmedEnv(env.WECHAT_MINIAPP_VPAY_OFFER_ID)
  const productionAppKey = trimmedEnv(env.WECHAT_MINIAPP_VPAY_APP_KEY)
  const sandboxAppKey = trimmedEnv(env.WECHAT_MINIAPP_VPAY_SANDBOX_APP_KEY)
  const envRaw = trimmedEnv(env.WECHAT_MINIAPP_VPAY_ENV)
  const appId = trimmedEnv(env.WECHAT_MINIAPP_APPID)
  const appSecret = trimmedEnv(env.WECHAT_MINIAPP_APPSECRET)
  const messageToken = trimmedEnv(env.WECHAT_MINIAPP_MESSAGE_TOKEN)
  const encodingAesKey = trimmedEnv(env.WECHAT_MINIAPP_MESSAGE_ENCODING_AES_KEY)
  const payEnv = envRaw === '0' ? 0 : envRaw === '1' ? 1 : null
  const activeAppKey = payEnv === 1 ? sandboxAppKey : payEnv === 0 ? productionAppKey : ''
  const commonSecretsPresent = Boolean(
    offerId && appId && appSecret && messageToken && encodingAesKeyOk(encodingAesKey),
  )
  let block: MiniappVirtualPayBlock | null = null
  if (envRaw === '') {
    block = 'env_missing'
  } else if (payEnv === null) {
    block = 'env_invalid'
  } else if (env.NODE_ENV === 'production' && payEnv === 1) {
    block = 'sandbox_in_production'
  } else if (!commonSecretsPresent || !activeAppKey) {
    block = 'env_missing'
  }
  const ready = block === null
  return {
    ready,
    block,
    env: payEnv,
    offerId: offerId || null,
    appKey: ready ? activeAppKey : null,
    appId: appId || null,
    messageToken: ready ? messageToken : null,
    encodingAesKey: ready ? encodingAesKey : null,
  }
}
