import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { assertProductionRuntimeGates } from '../src/config/production-runtime-gates'
import { AIGC_DEFAULT_PRODUCER } from '../src/common/pdf/aigc-label'
import { resolveJwtSecret } from '../src/common/jwt-verifier.module'
import {
  evaluateRecruitmentLock,
  operatorSelfReportNoticeText,
  recruitmentLockProductionError,
  recruitmentLockStartupLine,
} from '../src/recruitment-hosting/deployment-ownership'

if (process.env.RECRUITMENT_CONTENT_HOSTING_ENABLED === undefined) {
  process.env.RECRUITMENT_CONTENT_HOSTING_ENABLED = 'false'
}

type Env = Parameters<typeof assertProductionRuntimeGates>[0]
type FontProbe = Parameters<typeof assertProductionRuntimeGates>[1]

const FONT_OK: FontProbe = {
  ok: true,
  path: '/verify/NotoSansCJK-Regular.ttc',
  family: 'NotoSansCJKsc-Regular',
  tried: ['/verify/NotoSansCJK-Regular.ttc'],
}
const FONT_MISSING: FontProbe = {
  ok: false,
  path: null,
  family: null,
  tried: ['/missing/NotoSansCJK-Regular.ttc'],
}

const PROD_OK: Env = {
  NODE_ENV: 'production',
  JWT_SECRET: 'a-strong-production-secret-0123456789',
  // 2026-08-19 进入集中门禁：此前只在各调用点查长度，而 .env.example 的样值刚好够长。
  FILE_SIGNING_SECRET: 'a-strong-file-signing-secret-0123456789',
  SECRET_ENCRYPTION_KEY: 'a-strong-encryption-key-0123456789ab',
  FILE_STORAGE_DRIVER: 'cos',
  DATABASE_URL: 'postgresql://user:pass@127.0.0.1:5432/ai_job_print',
  REDIS_URL: 'redis://127.0.0.1:6379/0',
  SMS_PROVIDER: 'tencent',
  TENCENT_SMS_SECRET_ID: 'sms-secret-id',
  TENCENT_SMS_SECRET_KEY: 'sms-secret-key',
  TENCENT_SMS_SDK_APP_ID: 'sms-sdk-app-id',
  TENCENT_SMS_SIGN_NAME: 'sms-sign-name',
  TENCENT_SMS_TEMPLATE_ID: 'sms-template-id',
  OCR_PROVIDER: 'baidu',
  BAIDU_OCR_API_KEY: 'baidu-api-key',
  BAIDU_OCR_SECRET_KEY: 'baidu-secret-key',
  AI_PROVIDER: 'llm',
  AI_LLM_API_KEY: 'llm-api-key',
  AIGC_CONTENT_PRODUCER: '示例信息技术有限公司',
  PAYMENT_SESSION_SECRET: 'payment-session-secret-0123456789',
  TERMINAL_ADMIN_SECRET: 'a-strong-terminal-admin-secret-01234567',
  TERMINAL_ACTION_TOKEN_SECRET: 'a-strong-terminal-action-secret-0123456',
  // 商用隐私底线：用户原始材料必须完成 PII 检查后才能建打印任务。
  PRINT_REQUIRE_PII_SCAN: 'true',
  PRINT_REQUIRE_PRINTER_ONLINE: 'true',
  // Task 11：生产必须显式声明 print-scan 能力开关未配置行语义
  PRINT_SCAN_CAPABILITY_MODE: 'managed',
  // 反代可信跳数：生产必须显式声明 1..9（禁止 true）
  TRUST_PROXY_HOPS: '1',
  // Gate 0 batch 2：生产必须关闭共享 adminSecret 旧注册面。
  TERMINAL_LEGACY_REGISTER_ENABLED: 'false',
  TERMINAL_PLANNED_PROVISIONING_ENABLED: 'true',
}
const REQUIRED_SMS_KEYS = [
  'TENCENT_SMS_SECRET_ID',
  'TENCENT_SMS_SECRET_KEY',
  'TENCENT_SMS_SDK_APP_ID',
  'TENCENT_SMS_SIGN_NAME',
  'TENCENT_SMS_TEMPLATE_ID',
] as const

function expectAllowed(env: Env, label: string): void {
  assertProductionRuntimeGates(env, FONT_OK)
  console.log(`  PASS ${label}`)
}

function expectRejected(env: Env, expectedCode: string, label: string): void {
  try {
    assertProductionRuntimeGates(env, FONT_OK)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (!message.includes(expectedCode)) {
      throw new Error(`${label}: expected ${expectedCode}, got ${message}`)
    }
    console.log(`  PASS ${label}`)
    return
  }
  throw new Error(`${label}: expected rejection (${expectedCode})`)
}

/**
 * F-11（产品负责人 2026-09-29 批准方案①）：AI 类配置缺失 / 不合法**不拒启动**，
 * 只在返回值里带出降级问题码（main.ts 登记到 /health）。这里断言「放行 + 问题码恰好是这些」，
 * 不是「放行就完事」—— 否则把判定整段删掉也照样绿。
 */
function expectAiDegraded(env: Env, expectedCodes: string[], label: string): void {
  const report = assertProductionRuntimeGates(env, FONT_OK)
  const got = report.aiPlatform.issues.map((issue) => issue.code).sort()
  const want = [...expectedCodes].sort()
  if (!report.aiPlatform.enforced || JSON.stringify(got) !== JSON.stringify(want)) {
    throw new Error(`${label}: 期望放行且 AI 降级 ${want.join(',')}，实际 enforced=${report.aiPlatform.enforced} issues=${got.join(',') || '无'}`)
  }
  console.log(`  PASS ${label}`)
}

function expectJwtSecretAllowed(secret: string, label: string): void {
  const prev = process.env['JWT_SECRET']
  process.env['JWT_SECRET'] = secret
  try {
    const resolved = resolveJwtSecret()
    if (resolved !== secret) throw new Error(`${label}: resolved secret mismatch`)
    console.log(`  PASS ${label}`)
  } finally {
    if (prev === undefined) delete process.env['JWT_SECRET']
    else process.env['JWT_SECRET'] = prev
  }
}

function expectJwtSecretRejected(secret: string | undefined, label: string): void {
  const prev = process.env['JWT_SECRET']
  if (secret === undefined) delete process.env['JWT_SECRET']
  else process.env['JWT_SECRET'] = secret
  try {
    resolveJwtSecret()
  } catch {
    console.log(`  PASS ${label}`)
    if (prev === undefined) delete process.env['JWT_SECRET']
    else process.env['JWT_SECRET'] = prev
    return
  }
  if (prev === undefined) delete process.env['JWT_SECRET']
  else process.env['JWT_SECRET'] = prev
  throw new Error(`${label}: expected JWT verifier rejection`)
}

function main(): void {
  console.log('\n=== 生产运行时启动门禁验证 ===')

  // 非生产环境一律放行（即便配置不安全）
  expectAllowed(
    { NODE_ENV: 'development', JWT_SECRET: 'short', FILE_STORAGE_DRIVER: 'local', DATABASE_URL: 'file:./prisma/dev.db' },
    '开发环境放行（不强制生产门禁）',
  )
  expectAllowed(
    { JWT_SECRET: undefined, FILE_STORAGE_DRIVER: undefined, DATABASE_URL: 'file:./prisma/dev.db' },
    '未声明 NODE_ENV 时放行',
  )

  // 运行时 JwtModule 验签配置必须始终 fail-closed；不依赖 NODE_ENV。
  expectJwtSecretRejected(undefined, 'JwtVerifierModule 拒绝缺失 JWT_SECRET')
  expectJwtSecretRejected('too-short', 'JwtVerifierModule 拒绝过短 JWT_SECRET')
  expectJwtSecretAllowed('runtime-jwt-secret-0123456789', 'JwtVerifierModule 接受强 JWT_SECRET')

  // 生产环境：全部满足时放行
  expectAllowed(PROD_OK, '生产环境合规配置放行')
  try {
    assertProductionRuntimeGates(PROD_OK, FONT_MISSING)
    throw new Error('生产环境缺少中文字体时本应拒绝启动')
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (!message.includes('PRODUCTION_CJK_FONT_MISSING')) throw error
    console.log('  PASS 生产环境缺少中文字体时拒绝启动')
  }

  // 生产环境：JWT_SECRET 门禁
  expectRejected(
    { ...PROD_OK, JWT_SECRET: undefined },
    'PRODUCTION_JWT_SECRET_INVALID',
    '生产环境拒绝缺失 JWT_SECRET',
  )
  expectRejected(
    { ...PROD_OK, JWT_SECRET: 'too-short' },
    'PRODUCTION_JWT_SECRET_INVALID',
    '生产环境拒绝过短 JWT_SECRET（<16）',
  )

  // 生产环境：FILE_STORAGE_DRIVER 门禁
  expectRejected(
    { ...PROD_OK, FILE_STORAGE_DRIVER: 'local' },
    'PRODUCTION_FILE_STORAGE_DRIVER_NOT_COS',
    '生产环境拒绝 FILE_STORAGE_DRIVER=local',
  )
  expectRejected(
    { ...PROD_OK, FILE_STORAGE_DRIVER: undefined },
    'PRODUCTION_FILE_STORAGE_DRIVER_NOT_COS',
    '生产环境拒绝未设置 FILE_STORAGE_DRIVER',
  )

  // 生产环境：DATABASE_URL 门禁（委托 assertRuntimeDatabaseAllowed）
  expectRejected(
    { ...PROD_OK, DATABASE_URL: undefined },
    'PRODUCTION_DATABASE_URL_MISSING',
    '生产环境拒绝缺失 DATABASE_URL',
  )
  expectRejected(
    { ...PROD_OK, DATABASE_URL: 'file:./prisma/dev.db' },
    'PRODUCTION_SQLITE_FORBIDDEN',
    '生产环境拒绝 SQLite 数据库',
  )

  // 生产环境：Redis 必须配置，保障会员会话、队列、幂等和防重放能力
  expectRejected(
    { ...PROD_OK, REDIS_URL: undefined },
    'PRODUCTION_REDIS_URL_MISSING',
    '生产环境拒绝缺失 REDIS_URL',
  )

  // 生产环境：短信必须使用腾讯云真实 provider，且必填项齐全
  expectRejected(
    { ...PROD_OK, SMS_PROVIDER: undefined },
    'PRODUCTION_SMS_PROVIDER_NOT_TENCENT',
    '生产环境拒绝未设置 SMS_PROVIDER',
  )
  expectRejected(
    { ...PROD_OK, SMS_PROVIDER: 'log' },
    'PRODUCTION_SMS_PROVIDER_NOT_TENCENT',
    '生产环境拒绝 SMS_PROVIDER=log',
  )
  for (const key of REQUIRED_SMS_KEYS) {
    expectRejected(
      { ...PROD_OK, [key]: key.endsWith('KEY') ? '   ' : '' },
      'PRODUCTION_TENCENT_SMS_CONFIG_MISSING',
      `生产环境拒绝腾讯短信配置缺项:${key}`,
    )
  }

  // 生产环境：合规配置下 AI 全部开通（与原启动闸门等价，今天能起来的配置行为零变化）
  {
    const report = assertProductionRuntimeGates(PROD_OK, FONT_OK)
    const ai = report.aiPlatform
    if (!(ai.enforced && ai.llmConfigured && ai.ocrConfigured && ai.aigcConfigured && ai.generationAvailable && ai.issues.length === 0)) {
      throw new Error(`生产合规配置本应 AI 全部开通，实际 ${JSON.stringify(ai)}`)
    }
    console.log('  PASS 生产合规配置：AI 全部开通、无降级')
  }

  // 生产环境：OCR 缺失 / 不合法 → 放行，只降级图片识别（F-11，不再拖垮打印与支付）
  expectAiDegraded({ ...PROD_OK, OCR_PROVIDER: undefined }, ['OCR_PROVIDER_NOT_BAIDU'], '生产未设置 OCR_PROVIDER：放行，OCR 降级')
  expectAiDegraded({ ...PROD_OK, OCR_PROVIDER: 'disabled' }, ['OCR_PROVIDER_NOT_BAIDU'], '生产 OCR_PROVIDER=disabled：放行，OCR 降级')
  expectAiDegraded({ ...PROD_OK, OCR_PROVIDER: 'not-a-provider' }, ['OCR_PROVIDER_NOT_BAIDU'], '生产 OCR_PROVIDER 填错：放行，OCR 降级')
  expectAiDegraded({ ...PROD_OK, BAIDU_OCR_API_KEY: '   ' }, ['BAIDU_OCR_CONFIG_MISSING'], '生产百度 OCR 缺 API Key：放行，OCR 降级')
  expectAiDegraded({ ...PROD_OK, BAIDU_OCR_SECRET_KEY: undefined }, ['BAIDU_OCR_CONFIG_MISSING'], '生产百度 OCR 缺密钥：放行，OCR 降级')
  // 生产环境：AI 不是真实 LLM 或缺密钥 → 放行，AI 生成降级（绝不回退 mock，见 verify:ai-platform-degradation）
  expectAiDegraded({ ...PROD_OK, AI_PROVIDER: undefined }, ['AI_PROVIDER_NOT_LLM'], '生产未设置 AI_PROVIDER：放行，AI 降级')
  expectAiDegraded({ ...PROD_OK, AI_PROVIDER: 'mock' }, ['AI_PROVIDER_NOT_LLM'], '生产 AI_PROVIDER=mock：放行，AI 降级（不是 mock 出结果）')
  expectAiDegraded({ ...PROD_OK, AI_PROVIDER: 'openai' }, ['AI_PROVIDER_NOT_LLM'], '生产未闭环 AI provider stub：放行，AI 降级')
  expectAiDegraded({ ...PROD_OK, AI_LLM_API_KEY: '   ', TRTC_LLM_API_KEY: undefined }, ['AI_LLM_API_KEY_MISSING'], '生产缺真实 LLM 密钥：放行，AI 降级')
  expectAiDegraded(
    { ...PROD_OK, AI_LLM_API_KEY: undefined, TRTC_LLM_API_KEY: 'trtc-llm-api-key' },
    [],
    '生产环境允许 TRTC_LLM_API_KEY 作为 LLM 密钥兼容项（不降级）',
  )
  // AI 全缺也只是降级：一台「一个 AI 密钥都没配」的生产机器照样能起来打印收款
  expectAiDegraded(
    { ...PROD_OK, OCR_PROVIDER: undefined, AI_PROVIDER: undefined, AI_LLM_API_KEY: undefined, AIGC_CONTENT_PRODUCER: undefined },
    ['OCR_PROVIDER_NOT_BAIDU', 'AI_PROVIDER_NOT_LLM', 'AI_LLM_API_KEY_MISSING', 'AIGC_CONTENT_PRODUCER_MISSING'],
    '生产 AI 类配置全缺：放行，四项降级码齐全',
  )

  // 反向：AI 缺失的同时缺非 AI 密钥，照样拒启动 —— 证明放宽只覆盖 AI 类（授权边界）
  const AI_ALL_MISSING: Env = { ...PROD_OK, OCR_PROVIDER: undefined, AI_PROVIDER: undefined, AI_LLM_API_KEY: undefined, AIGC_CONTENT_PRODUCER: undefined }
  expectRejected({ ...AI_ALL_MISSING, JWT_SECRET: undefined }, 'PRODUCTION_JWT_SECRET_INVALID', 'AI 缺失时缺 JWT_SECRET 仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, FILE_SIGNING_SECRET: undefined }, 'PRODUCTION_FILE_SIGNING_SECRET_INVALID', 'AI 缺失时缺文件签名密钥仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, SECRET_ENCRYPTION_KEY: undefined }, 'PRODUCTION_SECRET_ENCRYPTION_KEY_INVALID', 'AI 缺失时缺加密密钥仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, FILE_STORAGE_DRIVER: 'local' }, 'PRODUCTION_FILE_STORAGE_DRIVER_NOT_COS', 'AI 缺失时存储非 cos 仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, DATABASE_URL: undefined }, 'PRODUCTION_DATABASE_URL_MISSING', 'AI 缺失时缺数据库仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, REDIS_URL: undefined }, 'PRODUCTION_REDIS_URL_MISSING', 'AI 缺失时缺 Redis 仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, SMS_PROVIDER: 'log' }, 'PRODUCTION_SMS_PROVIDER_NOT_TENCENT', 'AI 缺失时短信非腾讯仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, PAYMENT_SESSION_SECRET: undefined }, 'PRODUCTION_PAYMENT_SESSION_SECRET_INVALID', 'AI 缺失时缺支付会话密钥仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, PAYMENT_PROVIDER: 'sandbox' }, 'PRODUCTION_PAYMENT_PROVIDER_SANDBOX_FORBIDDEN', 'AI 缺失时沙箱支付仍拒启动')
  expectRejected({ ...AI_ALL_MISSING, TERMINAL_ADMIN_SECRET: undefined }, 'PRODUCTION_TERMINAL_ADMIN_SECRET_INVALID', 'AI 缺失时缺终端管理密钥仍拒启动')

  // 生产环境：短期支付会话签名密钥必须独立配置，不能回退 JWT / 文件签名密钥
  expectRejected(
    { ...PROD_OK, PAYMENT_SESSION_SECRET: undefined },
    'PRODUCTION_PAYMENT_SESSION_SECRET_INVALID',
    '生产环境拒绝缺失 PAYMENT_SESSION_SECRET',
  )
  expectRejected(
    { ...PROD_OK, PAYMENT_SESSION_SECRET: 'too-short' },
    'PRODUCTION_PAYMENT_SESSION_SECRET_INVALID',
    '生产环境拒绝过短 PAYMENT_SESSION_SECRET（<32）',
  )

  expectRejected(
    { ...PROD_OK, TERMINAL_ADMIN_SECRET: undefined },
    'PRODUCTION_TERMINAL_ADMIN_SECRET_INVALID',
    '生产环境拒绝缺失 TERMINAL_ADMIN_SECRET',
  )
  expectRejected(
    { ...PROD_OK, TERMINAL_ADMIN_SECRET: 'too-short' },
    'PRODUCTION_TERMINAL_ADMIN_SECRET_INVALID',
    '生产环境拒绝过短 TERMINAL_ADMIN_SECRET（<32）',
  )
  expectRejected(
    { ...PROD_OK, TERMINAL_ACTION_TOKEN_SECRET: undefined },
    'PRODUCTION_TERMINAL_ACTION_TOKEN_SECRET_INVALID',
    '生产环境拒绝缺失 TERMINAL_ACTION_TOKEN_SECRET',
  )
  expectRejected(
    { ...PROD_OK, TERMINAL_ACTION_TOKEN_SECRET: 'too-short' },
    'PRODUCTION_TERMINAL_ACTION_TOKEN_SECRET_INVALID',
    '生产环境拒绝过短 TERMINAL_ACTION_TOKEN_SECRET（<32）',
  )

  // 生产环境：支付通道门禁（C5-2 沙箱禁产 + C5-6 真实通道）
  expectRejected(
    { ...PROD_OK, PAYMENT_PROVIDER: 'sandbox' },
    'PRODUCTION_PAYMENT_PROVIDER_SANDBOX_FORBIDDEN',
    '生产环境拒绝 PAYMENT_PROVIDER=sandbox',
  )
  expectRejected(
    { ...PROD_OK, PAYMENT_PROVIDER: 'wechat,sandbox' },
    'PRODUCTION_PAYMENT_PROVIDER_SANDBOX_FORBIDDEN',
    '生产环境拒绝逗号列表中混入 sandbox',
  )
  expectAllowed(
    { ...PROD_OK, PAYMENT_PROVIDER: 'wechat,alipay' },
    '生产环境允许 wechat,alipay 真实通道（凭证齐全性由 Provider 工厂另行 fail-closed 校验）',
  )

  // 先付后印不再是部署开关：claim 无条件只领 payStatus='paid'，写死在
  // terminals-agent.service.ts 的 claimableWhere 里。这里只需证明启动门禁
  // 不再因为该变量的取值而放行或拒绝 —— 它已经不参与任何决策。
  //
  // 被删掉的用例里最危险的一条是「生产 + PAYMENT_PROVIDER=disabled +
  // PRINT_REQUIRE_PAID_BEFORE_CLAIM=false 允许启动」：它把「未支付可出纸」
  // 写成了合法部署形态。删除它不是放宽防线，因为对应的代码路径已经不存在。
  expectAllowed(
    { ...PROD_OK, PRINT_REQUIRE_PAID_BEFORE_CLAIM: 'false' },
    '旧的 paid-before-claim 变量已不参与启动决策（取 false 也不影响启动，且不再有可关闭的出纸门控）',
  )
  expectAllowed(
    { ...PROD_OK, PRINT_REQUIRE_PAID_BEFORE_CLAIM: undefined },
    '不再要求声明 paid-before-claim（开关已删除）',
  )

  // 生产环境：打印前 PII 检查必须显式开启，不能保留观察期 bypass。
  expectRejected(
    { ...PROD_OK, PRINT_REQUIRE_PII_SCAN: undefined },
    'PRODUCTION_PRINT_PII_SCAN_REQUIRED',
    '生产环境拒绝未设置 PRINT_REQUIRE_PII_SCAN',
  )
  expectRejected(
    { ...PROD_OK, PRINT_REQUIRE_PII_SCAN: 'false' },
    'PRODUCTION_PRINT_PII_SCAN_REQUIRED',
    '生产环境拒绝关闭 PRINT_REQUIRE_PII_SCAN',
  )
  expectRejected(
    { ...PROD_OK, PRINT_REQUIRE_PII_SCAN: 'yes' },
    'PRODUCTION_PRINT_PII_SCAN_REQUIRED',
    '生产环境拒绝 PRINT_REQUIRE_PII_SCAN 非 true 取值',
  )
  expectRejected(
    { ...PROD_OK, PRINT_REQUIRE_PII_SCAN: 'TRUE' },
    'PRODUCTION_PRINT_PII_SCAN_REQUIRED',
    '生产环境拒绝大小写变体，保持与运行时精确判定一致',
  )
  expectRejected(
    { ...PROD_OK, PRINT_REQUIRE_PII_SCAN: ' true ' },
    'PRODUCTION_PRINT_PII_SCAN_REQUIRED',
    '生产环境拒绝空格变体，避免启动门禁与建单门禁漂移',
  )

  // 生产环境：打印机离线 / 缺纸 / 故障时不得建单收款（PRT-03），必须显式开启。
  expectRejected(
    { ...PROD_OK, PRINT_REQUIRE_PRINTER_ONLINE: undefined },
    'PRODUCTION_PRINT_PRINTER_ONLINE_REQUIRED',
    '生产环境拒绝未设置 PRINT_REQUIRE_PRINTER_ONLINE',
  )
  expectRejected(
    { ...PROD_OK, PRINT_REQUIRE_PRINTER_ONLINE: 'false' },
    'PRODUCTION_PRINT_PRINTER_ONLINE_REQUIRED',
    '生产环境拒绝关闭 PRINT_REQUIRE_PRINTER_ONLINE',
  )
  expectRejected(
    { ...PROD_OK, PRINT_REQUIRE_PRINTER_ONLINE: 'TRUE' },
    'PRODUCTION_PRINT_PRINTER_ONLINE_REQUIRED',
    '生产环境拒绝 PRINT_REQUIRE_PRINTER_ONLINE 大小写变体，与建单门禁精确判定一致',
  )

  // Task 11：print-scan feature gate 显式声明
  expectRejected(
    { ...PROD_OK, PRINT_SCAN_CAPABILITY_MODE: undefined },
    'PRODUCTION_PRINT_SCAN_CAPABILITY_MODE_UNDECLARED',
    '生产环境拒绝未显式声明 PRINT_SCAN_CAPABILITY_MODE（print-scan feature gate 配置缺失即拒启动）',
  )
  expectRejected(
    { ...PROD_OK, PRINT_SCAN_CAPABILITY_MODE: 'enabled' },
    'PRODUCTION_PRINT_SCAN_CAPABILITY_MODE_UNDECLARED',
    '生产环境拒绝枚举外的 PRINT_SCAN_CAPABILITY_MODE 取值',
  )
  expectAllowed(
    { ...PROD_OK, PRINT_SCAN_CAPABILITY_MODE: 'strict' },
    '生产环境允许显式声明 strict（未配置能力行 fail-closed）',
  )

  // GB 45438 隐式标识的内容制作方：生产空着 / 只有空白 / 填产品名 → 放行但 AI 降级（F-11），
  // 写标识处（aigc-label.ts）在生产 fail-closed，出不了「生产方写成产品名」的 AI 文件。
  expectAiDegraded({ ...PROD_OK, AIGC_CONTENT_PRODUCER: undefined }, ['AIGC_CONTENT_PRODUCER_MISSING'], '生产未设置 AIGC_CONTENT_PRODUCER：放行，AI 降级')
  expectAiDegraded({ ...PROD_OK, AIGC_CONTENT_PRODUCER: '   ' }, ['AIGC_CONTENT_PRODUCER_MISSING'], '生产 AIGC_CONTENT_PRODUCER 只有空白：放行，AI 降级')
  expectAiDegraded(
    { ...PROD_OK, AIGC_CONTENT_PRODUCER: ` ${AIGC_DEFAULT_PRODUCER} ` },
    ['AIGC_CONTENT_PRODUCER_MISSING'],
    '生产把产品名当 AIGC_CONTENT_PRODUCER：放行，AI 降级',
  )
  expectAllowed(
    { ...PROD_OK, AIGC_CONTENT_PRODUCER: '91370200MA3EXAMPLE' },
    '生产环境允许用统一社会信用代码作 AIGC_CONTENT_PRODUCER',
  )

  // TRUST_PROXY_HOPS：生产必须显式跳数，禁止 true/false
  expectRejected(
    { ...PROD_OK, TRUST_PROXY_HOPS: undefined },
    'PRODUCTION_TRUST_PROXY_HOPS_UNDECLARED',
    '生产环境拒绝未显式声明 TRUST_PROXY_HOPS',
  )
  expectRejected(
    { ...PROD_OK, TRUST_PROXY_HOPS: 'true' },
    'TRUST_PROXY_HOPS_BOOLEAN_FORBIDDEN',
    '生产环境拒绝 TRUST_PROXY_HOPS=true（会信任任意 X-Forwarded-For）',
  )
  expectRejected(
    { ...PROD_OK, TRUST_PROXY_HOPS: '0' },
    'TRUST_PROXY_HOPS_INVALID',
    '生产环境拒绝非法跳数 0',
  )
  expectAllowed(
    { ...PROD_OK, TRUST_PROXY_HOPS: '2' },
    '生产环境允许显式声明 hops=2',
  )

  expectRejected(
    { ...PROD_OK, TERMINAL_LEGACY_REGISTER_ENABLED: undefined },
    'PRODUCTION_TERMINAL_LEGACY_REGISTER_FORBIDDEN',
    '生产环境拒绝未显式关闭 Terminal 共享密钥旧注册',
  )
  expectRejected(
    { ...PROD_OK, TERMINAL_LEGACY_REGISTER_ENABLED: 'true' },
    'PRODUCTION_TERMINAL_LEGACY_REGISTER_FORBIDDEN',
    '生产环境拒绝开启 Terminal 共享密钥旧注册',
  )
  expectRejected(
    { ...PROD_OK, TERMINAL_PLANNED_PROVISIONING_ENABLED: undefined },
    'PRODUCTION_TERMINAL_PLANNED_PROVISIONING_UNDECLARED',
    '生产环境拒绝未显式声明 planned writer 状态',
  )
  expectAllowed(
    { ...PROD_OK, TERMINAL_PLANNED_PROVISIONING_ENABLED: 'false' },
    '生产滚动部署第一阶段允许显式关闭 planned writer',
  )
  expectAllowed(
    { ...PROD_OK, TERMINAL_PLANNED_PROVISIONING_ENABLED: 'true' },
    '生产全实例升级后允许显式开启 planned writer',
  )

  // ── 照抄 .env.example 必须起不了生产（2026-08-19）────────────────────────
  //
  // 弱默认的危险不在「值不好」，在于**它们能跑**：示例里的密钥刻意做得够长，
  // 于是所有长度校验一律放行，运维照抄就能起一个用公开在仓库里的密钥签 JWT、
  // 做手机号 pepper 的生产实例。
  //
  // 覆盖名单仍是手写的（漏列就不会查），但样值本身从 .env.example 现场解析，
  // 不把「dev-xxx」字符串再抄一份到本文件。漏列的键合入前必须补进名单。
  const exampleText = readFileSync(join(__dirname, '..', '.env.example'), 'utf8')
  const exampleValues = new Map<string, string>()
  for (const line of exampleText.split('\n')) {
    const m = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim())
    if (!m) continue
    const value = (m[2] ?? '').trim().replace(/^["']|["']$/g, '')
    if (value) exampleValues.set(m[1] as string, value)
  }
  if (exampleValues.size === 0) throw new Error('解析 .env.example 得到 0 个键，格式可能已变')

  // 只针对门禁真正覆盖的敏感键做断言；其余键（端口、区域、开关）不在此列。
  const GUARDED_SECRET_KEYS = [
    'JWT_SECRET',
    'FILE_SIGNING_SECRET',
    'SECRET_ENCRYPTION_KEY',
    'PAYMENT_SESSION_SECRET',
    'TERMINAL_ADMIN_SECRET',
    'TERMINAL_ACTION_TOKEN_SECRET',
  ] as const
  let checked = 0
  for (const key of GUARDED_SECRET_KEYS) {
    const sample = exampleValues.get(key)
    if (!sample) {
      throw new Error(`.env.example 缺少 ${key} 的可跑样值 —— 本节靠它证明样值会被拒`)
    }
    expectRejected(
      { ...PROD_OK, [key]: sample } as Env,
      'PRODUCTION_SAMPLE_SECRET_FORBIDDEN',
      `生产拒绝 .env.example 的 ${key} 样值`,
    )
    checked += 1
  }
  console.log(`  PASS 已对 ${checked} 个敏感键逐一证明「照抄示例起不了生产」`)

  // 示例文件不得再出现真实生产资源标识（原先写着真实 COS 桶名）。
  const bucket = exampleValues.get('TENCENT_COS_BUCKET')
  if (bucket) {
    throw new Error(`.env.example 的 TENCENT_COS_BUCKET 必须留空，当前为「${bucket}」——不得泄露生产资源标识`)
  }
  console.log('  PASS .env.example 未写入真实 COS 桶名')

  assertTrtcLlmProxyCases()
  assertRecruitmentLockCases()
  assertRecruitmentLockCopy()
  assertAdminSelfReportNoticeRendered()
  assertPreflightForceValue()

  console.log('\n=== ALL PASS ===')
}

/** 数字人语音转发：默认关，关着不影响启动；开着没配齐、开关写错都拒绝启动，报错不回显值。 */
function assertTrtcLlmProxyCases(): void {
  console.log('\n=== 数字人语音转发（默认关）===')
  const key = 'a-strong-voice-proxy-key-0123456789abcdef'
  const on: Env = { ...PROD_OK, TRTC_LLM_PROXY_ENABLED: 'true', TRTC_LLM_PROXY_KEY: key, KIOSK_PUBLIC_BASE_URL: 'https://kiosk.example.com' }
  for (const value of [undefined, '', '   ', 'false']) {
    expectAllowed({ ...PROD_OK, TRTC_LLM_PROXY_ENABLED: value }, `开关为 ${JSON.stringify(value ?? '未设置')}：不要求密钥和公网地址，照常启动`)
  }
  expectAllowed(on, '开着且配齐：照常启动')
  expectAllowed({ ...on, KIOSK_PUBLIC_BASE_URL: 'https://kiosk.example.com/some/path' }, '公网地址带路径：只取域名，照常启动')
  for (const value of ['TRUE', 'True', '1', 'on', 'yes', 'enabled']) {
    expectRejected({ ...on, TRTC_LLM_PROXY_ENABLED: value }, 'TRTC_LLM_PROXY_SWITCH_INVALID', `开关写成 ${JSON.stringify(value)}：拒绝启动（会被当成没开）`)
  }
  for (const [label, value] of [['没配', undefined], ['空串', ''], ['只有空白', '    '], ['太短', 'short-key'], ['中间有空白', `${key} ${key}`], ['含中文', `${key}密钥`]] as const) {
    expectRejected({ ...on, TRTC_LLM_PROXY_KEY: value }, 'TRTC_LLM_PROXY_KEY_INVALID', `开着但转发密钥${label}：拒绝启动`)
  }
  for (const name of ['TRTC_LLM_API_KEY', 'AI_LLM_API_KEY'] as const) {
    expectRejected({ ...on, [name]: key }, 'TRTC_LLM_PROXY_KEY_REUSED', `转发密钥与模型密钥 ${name} 相同：拒绝启动`)
  }
  for (const prefix of ['dev-only-', 'test-', 'replace-with-', 'change-me']) {
    expectRejected({ ...on, TRTC_LLM_PROXY_KEY: `${prefix}${key}` }, 'PRODUCTION_SAMPLE_SECRET_FORBIDDEN', `转发密钥以样值前缀 ${prefix} 开头：拒绝启动`)
  }
  for (const [label, value] of [
    ['没配', undefined], ['空串', ''], ['不是网址', 'kiosk.example.com'], ['http', 'http://kiosk.example.com'], ['本机', 'https://localhost:3010'],
    ['本机 IP', 'http://127.0.0.1:3010'], ['内网 IP', 'https://192.168.1.8'], ['IPv6', 'https://[fd00::1]'], ['内网后缀', 'https://kiosk.internal'],
    ['没有点的主机名', 'https://kiosk'], ['带账号', 'https://user:pass@kiosk.example.com'],
  ] as const) {
    expectRejected({ ...on, KIOSK_PUBLIC_BASE_URL: value }, 'TRTC_LLM_PROXY_BASE_URL_INVALID', `开着但公网地址${label}：拒绝启动`)
  }
  const samples: Array<[Env, string[]]> = [
    [{ ...on, TRTC_LLM_PROXY_KEY: 'leak-me' }, ['leak-me']],
    [{ ...on, TRTC_LLM_API_KEY: key }, [key]],
    [{ ...on, KIOSK_PUBLIC_BASE_URL: 'https://user:pass@kiosk.example.com' }, ['user:pass', 'kiosk.example.com']],
    [{ ...on, TRTC_LLM_PROXY_ENABLED: 'key-pasted-into-the-switch' }, ['key-pasted-into-the-switch']],
  ]
  for (const [env, values] of samples) {
    let message = ''
    try { assertProductionRuntimeGates(env, FONT_OK) } catch (error) { message = error instanceof Error ? error.message : String(error) }
    if (!message || values.some((value) => message.includes(value))) throw new Error(`拒绝启动的报错不得回显配置的值：${message}`)
  }
  console.log('  PASS 拒绝启动的报错只写变量名，不回显密钥与地址')
}

function assertAdminSelfReportNoticeRendered(): void {
  const repoRoot = join(__dirname, '../../..')
  const testFile = join(repoRoot, 'apps/admin/src/routes/components/recruitment/RecruitmentHostingNotice.test.tsx')
  const env = { ...process.env, NO_COLOR: '1' }
  delete env.FORCE_COLOR
  const result = spawnSync(process.execPath, [
    '--import',
    pathToFileURL(join(repoRoot, 'services/api/node_modules/tsx/dist/esm/index.mjs')).href,
    '--test',
    testFile,
  ], {
    cwd: join(repoRoot, 'apps/admin'),
    encoding: 'utf8',
    env,
  })
  const output = `${result.stdout ?? ''}\n${result.stderr ?? ''}`
  if (result.status !== 0) {
    throw new Error(`后台自报提示条两态用例失败\n${output.slice(-1500)}`)
  }
  console.log('  PASS 后台自报提示条两态：有自报时整句等于「运营单位自报：…本软件未核验。」，空自报不出现')
}

function assertRecruitmentLockCases(): void {
  console.log('\n=== 招聘锁（只在生产拒绝启动）===')
  const hostingOn = { ...PROD_OK, RECRUITMENT_CONTENT_HOSTING_ENABLED: 'true' }
  const privateReady = {
    ...hostingOn,
    DEPLOYMENT_OWNERSHIP: 'customer_private',
    RECRUITMENT_OPERATOR_NAME: '示例职业介绍所',
    RECRUITMENT_OPERATOR_LICENSE_NO: '鲁人社证字〔2026〕第001号',
  }
  expectRejected(hostingOn, 'PRODUCTION_RECRUITMENT_HOSTING_LOCKED', '生产 + 托管开 + 归属不写 → 拒')
  expectRejected(
    { ...hostingOn, DEPLOYMENT_OWNERSHIP: 'cloud' },
    'PRODUCTION_RECRUITMENT_HOSTING_LOCKED',
    '生产 + 托管开 + 归属写错 cloud → 拒',
  )
  expectRejected(
    { ...hostingOn, DEPLOYMENT_OWNERSHIP: 'vendor_cloud' },
    'PRODUCTION_RECRUITMENT_HOSTING_LOCKED',
    '生产 + 托管开 + 归属 vendor_cloud → 拒',
  )
  expectRejected(
    { ...hostingOn, DEPLOYMENT_OWNERSHIP: '' },
    'PRODUCTION_RECRUITMENT_HOSTING_LOCKED',
    '生产 + 托管开 + 归属空串 → 拒',
  )
  expectRejected(
    { ...hostingOn, DEPLOYMENT_OWNERSHIP: 'CUSTOMER_PRIVATE' },
    'PRODUCTION_RECRUITMENT_HOSTING_LOCKED',
    '生产 + 托管开 + 归属 CUSTOMER_PRIVATE → 拒',
  )
  for (const value of ['yes', 'on', '1', ' TRUE ']) {
    expectRejected(
      { ...PROD_OK, RECRUITMENT_CONTENT_HOSTING_ENABLED: value },
      'PRODUCTION_RECRUITMENT_HOSTING_LOCKED',
      `生产 + 托管写成 ${JSON.stringify(value)} + 归属不写 → 拒`,
    )
  }
  expectRejected(
    { ...privateReady, RECRUITMENT_OPERATOR_NAME: undefined },
    'PRODUCTION_RECRUITMENT_OPERATOR_SELF_REPORT_MISSING',
    '生产 + 私有化 + 托管开 + 缺名称 → 拒',
  )
  expectRejected(
    { ...privateReady, RECRUITMENT_OPERATOR_LICENSE_NO: undefined },
    'PRODUCTION_RECRUITMENT_OPERATOR_SELF_REPORT_MISSING',
    '生产 + 私有化 + 托管开 + 缺编号 → 拒',
  )
  expectRejected(
    { ...privateReady, RECRUITMENT_OPERATOR_NAME: '   ', RECRUITMENT_OPERATOR_LICENSE_NO: ' \t ' },
    'PRODUCTION_RECRUITMENT_OPERATOR_SELF_REPORT_MISSING',
    '生产 + 私有化 + 托管开 + 两项只有空格 → 拒',
  )
  expectAllowed(privateReady, '生产 + 私有化 + 托管开 + 两项齐全 → 通过')
  expectRejected(
    { ...privateReady, DEPLOYMENT_OWNERSHIP: ' Customer_Private ' },
    'PRODUCTION_RECRUITMENT_HOSTING_LOCKED',
    '生产 + 归属写成 Customer_Private（带空格）→ 拒绝（LOCKED）',
  )
  expectAllowed(
    { ...privateReady, DEPLOYMENT_OWNERSHIP: 'customer_private ' },
    '生产 + 归属写成 customer_private（尾部空格）+ 两项齐全 → 通过',
  )
  expectAllowed(
    { ...privateReady, DEPLOYMENT_OWNERSHIP: ' customer_private ' },
    '生产 + 归属写成 customer_private（首尾空格）+ 两项齐全 → 通过',
  )
  expectAllowed(PROD_OK, '生产 + 托管关 + 归属不写 → 通过')
  expectAllowed(
    { NODE_ENV: 'development', RECRUITMENT_CONTENT_HOSTING_ENABLED: 'true' },
    '非生产 + 托管开 + 归属不写 → 不拒',
  )
}

function assertRecruitmentLockCopy(): void {
  const fullLicense = '鲁人社证字〔2026〕第001号'
  const reported = evaluateRecruitmentLock({
    DEPLOYMENT_OWNERSHIP: 'customer_private',
    RECRUITMENT_CONTENT_HOSTING_ENABLED: 'true',
    RECRUITMENT_OPERATOR_NAME: ' 示例职业介绍所 ',
    RECRUITMENT_OPERATOR_LICENSE_NO: `  ${fullLicense}  `,
  })
  const selfReport = reported.selfReport
  if (!selfReport || selfReport.name !== '示例职业介绍所' || selfReport.licenseNumber !== fullLicense) {
    throw new Error(`selfReport 必须是去首尾空格后的全文，实际 ${JSON.stringify(reported.selfReport)}`)
  }
  const notice = operatorSelfReportNoticeText(selfReport)
  const startupOn = recruitmentLockStartupLine(reported)
  const startupOff = recruitmentLockStartupLine(evaluateRecruitmentLock({}))
  const startupPrivateOff = recruitmentLockStartupLine(
    evaluateRecruitmentLock({ DEPLOYMENT_OWNERSHIP: 'customer_private' }),
  )
  const locked = recruitmentLockProductionError('locked_vendor_cloud')
  const missing = recruitmentLockProductionError('operator_self_report_missing')
  const vendorOnNonProd =
    '[WARN] RECRUITMENT_LOCK: 非生产环境：部署归属=我方云；招聘内容托管=开（生产环境会拒绝启动）'
  const privateMissingNonProd =
    '[WARN] RECRUITMENT_LOCK: 非生产环境：部署归属=客户私有化部署；招聘内容托管=开；运营单位自报缺项（生产环境会拒绝启动）'
  const vendorOn = recruitmentLockStartupLine(
    evaluateRecruitmentLock({ RECRUITMENT_CONTENT_HOSTING_ENABLED: 'true' }),
  )
  const privateOnMissing = recruitmentLockStartupLine(
    evaluateRecruitmentLock({
      DEPLOYMENT_OWNERSHIP: 'customer_private',
      RECRUITMENT_CONTENT_HOSTING_ENABLED: 'true',
    }),
  )
  const texts = [notice, startupOn, locked?.message ?? '', missing?.message ?? '', vendorOn, privateOnMissing]
  for (const text of texts) {
    if (text.includes('已核验') || text.includes('已认证') || text.includes('持证') || text.includes('认证')) {
      throw new Error(`文案含禁用词：${text}`)
    }
  }
  if (!notice.includes('本软件未核验') || !startupOn.includes('本软件未核验') || !notice.includes(fullLicense)) {
    throw new Error('自报文案必须含「本软件未核验」和编号全文')
  }
  if (startupOff !== '[INFO] RECRUITMENT_LOCK: 部署归属=我方云；招聘内容托管=关') {
    throw new Error(`我方云启动日志不符：${startupOff}`)
  }
  if (startupPrivateOff !== '[INFO] RECRUITMENT_LOCK: 部署归属=客户私有化部署；招聘内容托管=关') {
    throw new Error(`私有化托管关启动日志不符：${startupPrivateOff}`)
  }
  if (vendorOn !== vendorOnNonProd) {
    throw new Error(`我方云托管开的非生产启动日志不符：${vendorOn}`)
  }
  if (privateOnMissing !== privateMissingNonProd) {
    throw new Error(`缺自报时不得写成已自报：${privateOnMissing}`)
  }
  for (const text of [vendorOn, privateOnMissing]) {
    if (!text.includes('非生产环境')) {
      throw new Error(`非生产启动日志必须写明非生产环境：${text}`)
    }
    if (text.includes('已核验') || text.includes('已认证') || text.includes('持证')) {
      throw new Error(`非生产启动日志含禁用词：${text}`)
    }
  }
  if (
    startupOn !==
    `[INFO] RECRUITMENT_OPERATOR_SELF_REPORTED: 部署归属=客户私有化部署；招聘内容托管=开；${notice}`
  ) {
    throw new Error(`私有化托管开启动日志不符：${startupOn}`)
  }
  console.log('  PASS 自报文案含「本软件未核验」、不含禁用词，编号为全文')
}

/** 键名像密钥。从用例实际写给预检的 .env 文本里取，不手抄值。 */
const PREFLIGHT_SECRET_KEY = /SECRET|_KEY|TOKEN|PASSWORD|DATABASE_URL|REDIS_URL/

function unquoteEnvValue(raw: string): string {
  const trimmed = raw.trim()
  if (trimmed.length >= 2) {
    const quote = trimmed[0]
    if ((quote === '"' || quote === "'") && trimmed.endsWith(quote)) return trimmed.slice(1, -1)
  }
  return trimmed
}

/**
 * 按行解析这条用例喂给预检的 .env。命中密钥键的值（去掉引号）都不许出现在输出里。
 * DATABASE_URL 的账号口令段（夹具里是 user:pass）单独再罩一层。
 */
function secretValuesFromEnvText(envText: string): string[] {
  const values: string[] = []
  const seen = new Set<string>()
  const add = (value: string) => {
    if (!value || seen.has(value)) return
    seen.add(value)
    values.push(value)
  }
  for (const rawLine of envText.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const body = /^export\s+/.test(line) ? line.replace(/^export\s+/, '') : line
    const eq = body.indexOf('=')
    if (eq <= 0) continue
    const key = body.slice(0, eq).trim()
    if (!PREFLIGHT_SECRET_KEY.test(key)) continue
    const value = unquoteEnvValue(body.slice(eq + 1))
    add(value)
    if (!/DATABASE_URL/.test(key)) continue
    const scheme = value.indexOf('://')
    if (scheme < 0) continue
    const rest = value.slice(scheme + 3)
    const at = rest.indexOf('@')
    if (at > 0) add(rest.slice(0, at))
  }
  return values
}

function assertPreflightForceValue(): void {
  console.log('\n=== 预检 --force-value ===')
  const script = join(__dirname, 'preflight-production-gates.mjs')
  const run = (extraArgs: string[], envBody = 'RECRUITMENT_CONTENT_HOSTING_ENABLED=true\n') => {
    const dir = mkdtempSync(join(tmpdir(), 'recruitlock-preflight-'))
    const envFile = join(dir, '.env')
    writeFileSync(envFile, envBody, 'utf8')
    try {
      const result = spawnSync(process.execPath, [script, '--env-file', envFile, ...extraArgs], { encoding: 'utf8' })
      return { status: result.status, output: `${result.stdout ?? ''}\n${result.stderr ?? ''}` }
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  }
  const expectFail = (extraArgs: string[], needle: string, label: string, hiddenValues: string[] = [], envBody?: string) => {
    const body = envBody ?? 'RECRUITMENT_CONTENT_HOSTING_ENABLED=true\n'
    const result = run(extraArgs, body)
    const forbidden = hiddenValues.concat(secretValuesFromEnvText(body).filter((value) => !hiddenValues.includes(value)))
    const leaked = forbidden.find((value) => result.output.includes(value))
    if (result.status === 0 || !result.output.includes(needle) || leaked) {
      throw new Error(`${label}: 期望失败且含 ${needle}，status=${result.status} leaked=${leaked ?? ''} output=${result.output.slice(0, 500)}`)
    }
    console.log(`  PASS ${label}`)
  }
  const expectOk = (extraArgs: string[], label: string, envBody: string) => {
    const result = run(extraArgs, envBody)
    if (result.status !== 0 || !result.output.includes('PREFLIGHT OK')) {
      throw new Error(`${label}: 期望 PREFLIGHT OK，status=${result.status} output=${result.output.slice(0, 800)}`)
    }
    console.log(`  PASS ${label}`)
  }
  const hostingOnPrivate = [
    'JWT_SECRET=a-strong-production-secret-0123456789',
    'FILE_SIGNING_SECRET=a-strong-file-signing-secret-0123456789',
    'SECRET_ENCRYPTION_KEY=a-strong-encryption-key-0123456789ab',
    'FILE_STORAGE_DRIVER=cos',
    'DATABASE_URL="postgresql://user:pass@127.0.0.1:5432/ai_job_print"',
    'REDIS_URL=redis://127.0.0.1:6379/0',
    'SMS_PROVIDER=tencent',
    'TENCENT_SMS_SECRET_ID=sms-secret-id',
    'TENCENT_SMS_SECRET_KEY=sms-secret-key',
    'TENCENT_SMS_SDK_APP_ID=sms-sdk-app-id',
    'TENCENT_SMS_SIGN_NAME=sms-sign-name',
    'TENCENT_SMS_TEMPLATE_ID=sms-template-id',
    'OCR_PROVIDER=baidu',
    'BAIDU_OCR_API_KEY=baidu-api-key',
    'BAIDU_OCR_SECRET_KEY=baidu-secret-key',
    'AI_PROVIDER=llm',
    'AI_LLM_API_KEY=llm-api-key',
    'AIGC_CONTENT_PRODUCER=示例信息技术有限公司',
    'PAYMENT_SESSION_SECRET=payment-session-secret-0123456789',
    'TERMINAL_ADMIN_SECRET=a-strong-terminal-admin-secret-01234567',
    'TERMINAL_ACTION_TOKEN_SECRET=a-strong-terminal-action-secret-0123456',
    'PRINT_REQUIRE_PII_SCAN=true',
    'PRINT_REQUIRE_PRINTER_ONLINE=true',
    'PRINT_SCAN_CAPABILITY_MODE=managed',
    'TRUST_PROXY_HOPS=1',
    'TERMINAL_LEGACY_REGISTER_ENABLED=false',
    'TERMINAL_PLANNED_PROVISIONING_ENABLED=true',
    'RECRUITMENT_CONTENT_HOSTING_ENABLED=true',
    'DEPLOYMENT_OWNERSHIP=customer_private',
    'RECRUITMENT_OPERATOR_NAME=示例职业介绍所',
    'RECRUITMENT_OPERATOR_LICENSE_NO=鲁人社证字〔2026〕第001号',
    '',
  ].join('\n')
  const hostingOffPrivate = hostingOnPrivate.replace('RECRUITMENT_CONTENT_HOSTING_ENABLED=true\n', '')
  const forceVendor = ['--force-value', 'DEPLOYMENT_OWNERSHIP=vendor_cloud']
  expectFail([], 'PRODUCTION_RECRUITMENT_HOSTING_LOCKED', '.env 没写归属 + 托管开 → 预检失败')
  expectFail(
    ['--force-value', 'DEPLOYMENT_OWNERSHIP=customer_private'],
    'PRODUCTION_RECRUITMENT_OPERATOR_SELF_REPORT_MISSING',
    '--force-value 私有化但缺自报 → 预检失败',
  )
  expectFail(
    ['--force-value', 'deployment_ownership=vendor_cloud'],
    'PREFLIGHT_USAGE',
    '键名小写 → PREFLIGHT_USAGE',
  )
  expectFail(
    ['--force-value', 'DEPLOYMENT_OWNERSHIP=zz-empty-sentinel,'],
    'PREFLIGHT_USAGE',
    '--force-value 空项 → PREFLIGHT_USAGE',
    ['zz-empty-sentinel'],
  )
  expectFail(
    ['--force-value', 'DUP_FORCE_KEY=zz-dup-one,DUP_FORCE_KEY=zz-dup-two'],
    'PREFLIGHT_USAGE',
    '--force-value 重复键 → PREFLIGHT_USAGE',
    ['zz-dup-one', 'zz-dup-two'],
  )
  expectFail(
    ['--force-true', 'PRINT_REQUIRE_PII_SCAN', '--force-value', 'PRINT_REQUIRE_PII_SCAN=zz-overlap-secret'],
    'PREFLIGHT_USAGE',
    '--force-value 与 --force-true 同名键 → PREFLIGHT_USAGE',
    ['zz-overlap-secret'],
  )
  const hiddenFixtureValues = [
    'ci-only-hidden-value-alpha',
    'ci-only-hidden-value-bravo',
    'ci-only-hidden-value-charlie',
  ]
  const hostingOnPrivateWithHidden = `${hostingOnPrivate}${hiddenFixtureValues
    .map((value, index) => `CI_ONLY_HIDDEN_${index}=${value}`)
    .join('\n')}\n`
  expectFail(
    forceVendor,
    'PRODUCTION_RECRUITMENT_HOSTING_LOCKED',
    '.env 写私有化且托管开，--force-value 压成 vendor_cloud → 预检失败，且不回显夹具 .env 的值',
    hiddenFixtureValues,
    hostingOnPrivateWithHidden,
  )
  expectOk(
    forceVendor,
    '同一份 .env 去掉托管开，--force-value 仍是 vendor_cloud → 预检通过',
    hostingOffPrivate,
  )
  // 语音转发：预检用构建产物跑同一道闸门，配错时在备份和重启之前就停下。
  const voiceProxyOn = `${hostingOffPrivate}TRTC_LLM_PROXY_ENABLED=true\n`
  expectFail(forceVendor, 'TRTC_LLM_PROXY_KEY_INVALID', '.env 开了语音转发但没配密钥 → 预检失败', [], voiceProxyOn)
  expectOk(
    forceVendor,
    '.env 开了语音转发且密钥、公网地址配齐 → 预检通过',
    `${voiceProxyOn}TRTC_LLM_PROXY_KEY=a-strong-voice-proxy-key-0123456789abcdef\nKIOSK_PUBLIC_BASE_URL=https://kiosk.example.com\n`,
  )
}

main()
