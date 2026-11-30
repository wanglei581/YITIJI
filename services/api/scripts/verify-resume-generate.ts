/**
 * 阶段2A — AI 简历生成 MVP 验证。
 *
 * 覆盖(对应需求验收点):
 *   1.  防编造(结构):LLM 桩返回多余条目/缺条目 → 判非法重试,两次仍坏 → 明确失败,绝不出半截简历。
 *   2.  防编造(事实字段):学校/公司/职务/证书逐字等于用户输入,LLM 无法改写事实。
 *   3.  合规拦截:润色文本命中拦截词(保录用等) → 丢弃润色回退用户原文。
 *   4.  未配置 → AI_PROVIDER_NOT_CONFIGURED 明确失败,不 fallback mock。
 *   5.  缺失提示:无联系方式/无教育经历 → missingHints 确定性给出(AI 不代填)。
 *   6.  持久化+令牌:kind='generate' 落库;匿名铸一次性 accessToken(响应仅一次,DB 只存 hash);
 *       正确 token 可读,错 token / 无 token → AI_TASK_NOT_FOUND;payloadJson 不含明文 token。
 *   7.  PDF 导出:pdfkit 渲染真实 PDF(%PDF 魔数,页数≥1,中文字体内嵌);
 *       匿名导出保持短期保存;会员确认版导出写入 optimized/sourceFileId,
 *       可按保存策略延长至长期;文件名不含手机号;签名 URL 含 expires/sig 参数。
 *   8.  mock provider:同一防编造契约(事实字段逐字复制)。
 *
 * 运行:pnpm --filter @ai-job-print/api verify:resume-generate
 */
import 'dotenv/config'
import { createServer } from 'http'
import type { AddressInfo } from 'net'
import { randomUUID } from 'crypto'
import { Logger } from '@nestjs/common'

if (!process.env['FILE_SIGNING_SECRET'] || process.env['FILE_SIGNING_SECRET'].length < 32) {
  process.env['FILE_SIGNING_SECRET'] = 'verify-resume-generate-test-secret-0123456789'
}
// 强制本地存储,绝不把测试文件写入生产 COS
process.env['FILE_STORAGE_DRIVER'] = 'local'
process.env['AI_PROVIDER'] = 'mock'

import { PrismaService } from '../src/prisma/prisma.service'
import { AuditService } from '../src/audit/audit.service'
import { StorageService } from '../src/storage/storage.service'
import { FilesService } from '../src/files/files.service'
import { CURRENT_RETENTION_CONSENT_VERSION } from '../src/files/retention-policy'
import { AiService } from '../src/ai/ai.service'
import { MockAiProvider } from '../src/ai/providers/mock.provider'
import { LlmResumeGenerateService } from '../src/ai/resume/llm-resume-generate.service'
import { ResumePdfService } from '../src/ai/resume/resume-pdf.service'
import type { ResumeGenerateInput } from '../src/ai/interfaces/ai-provider.interface'
import { takeawayCallers, type TakeawayCallers } from './support/takeaway-callers'
import { takeawayTtlProblem } from './support/takeaway-ttl'

function pass(m: string) { console.log(`  PASS ${m}`) }
function fail(m: string): never { console.error(`  FAIL ${m}`); process.exitCode = 1; throw new Error(m) }

function errCode(e: unknown): string | undefined {
  const ex = e as { getResponse?: () => unknown; response?: unknown }
  const resp = (typeof ex.getResponse === 'function' ? ex.getResponse() : ex.response) as
    | { error?: { code?: string } } | undefined
  return resp?.error?.code
}

const jw = (...parts: string[]) => parts.join('')

const INPUT: ResumeGenerateInput = {
  basic: { name: '验证用户', phone: '13800000000', city: '青岛' },
  intention: { position: '前端开发工程师', city: '青岛' },
  education: [{ school: '验证大学', major: '计算机', degree: '本科', period: '2021-2025', description: '主修数据结构' }],
  experience: [{ company: '验证科技公司', role: '前端实习生', period: '2024.07-2024.12', description: '参与官网开发 维护组件库' }],
  projects: [{ name: '验证项目', role: '负责人', description: '做了一个校园二手平台' }],
  skills: ['JavaScript', 'React'],
  certificates: ['英语六级'],
}

// LLM 桩:按队列出响应
type StubResponse = { status: number; content?: string }
let responseQueue: StubResponse[] = []
let llmCallCount = 0
const setResponses = (arr: StubResponse[]) => { responseQueue = arr.slice(); llmCallCount = 0 }

function validPolish(mut?: (o: Record<string, unknown>) => void): string {
  const o: Record<string, unknown> = {
    summary: '计算机专业应届生，目标岗位为前端开发工程师，具备扎实的前端基础。',
    educationDesc: ['主修数据结构、操作系统等核心课程，成绩优良。'],
    experienceDesc: ['参与公司官网前端开发，负责组件库维护与页面性能优化。'],
    projectDesc: ['主导校园二手交易平台前端搭建，覆盖商品发布与站内沟通流程。'],
    skillsPolished: ['JavaScript', 'React'],
  }
  if (mut) mut(o)
  return JSON.stringify(o)
}

async function main(): Promise<void> {
  console.log('\n=== 阶段2A AI 简历生成 MVP 验证 ===')

  Logger.overrideLogger({ log: () => {}, error: () => {}, warn: () => {}, debug: () => {}, verbose: () => {}, fatal: () => {} })

  const server = createServer((req, res) => {
    const chunks: Buffer[] = []
    req.on('data', (c: Buffer) => chunks.push(c))
    req.on('end', () => {
      llmCallCount++
      const next = responseQueue.shift() ?? { status: 200, content: validPolish() }
      res.statusCode = next.status
      res.setHeader('Content-Type', 'application/json')
      res.end(next.status === 200 ? JSON.stringify({ choices: [{ message: { content: next.content } }] }) : '{"error":"stub"}')
    })
  })
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', () => r()))
  const baseURL = `http://127.0.0.1:${(server.address() as AddressInfo).port}/v1`

  const cfgBase = {
    vendor: 'deepseek', model: 'stub', baseURL, systemPrompt: '', roleScope: '',
    forbiddenWords: [] as string[], temperature: 0.3, enabled: true,
  }
  const configured = {
    getApiKey: (f?: string) => (f === 'resume_generate' ? 'stub-key' : null),
    getConfig: (f?: string) => ({ ...cfgBase, enabled: f === 'resume_generate' }),
    isReady: (f?: string) => f === 'resume_generate',
  }
  const unconfigured = { getApiKey: () => null, getConfig: () => ({ ...cfgBase, enabled: false }), isReady: () => false }

  const genSvc = new LlmResumeGenerateService(configured as never)
  const genSvcOff = new LlmResumeGenerateService(unconfigured as never)

  // 合法 DTO 也能触发实体上限；必须在实际生成调用点阻止不完整兜底外发。
  {
    const { plainToInstance } = await import('class-transformer')
    const { validate } = await import('class-validator')
    const { ResumeGenerateRequestDto } = await import('../src/ai/dto/resume-generate.dto')
    const descriptions = Array.from({ length: 6 }, (_, group) => Array.from({ length: 45 }, (_, i) =>
      `姓名：测${String.fromCharCode(0x4e00 + group * 45 + i)}`).join('\n'))
    const dto = plainToInstance(ResumeGenerateRequestDto, {
      basic: { name: '合成测试用户' }, intention: {},
      education: descriptions.map((description) => ({ school: '合成学校', description })),
      experience: [{ company: '合成公司', role: '职员', description: '手机号：138 0013 8000' }],
      projects: [], skills: [], certificates: [],
    })
    if ((await validate(dto, { whitelist: true, forbidNonWhitelisted: true })).length) fail('PII. 合成复现必须符合真实 DTO')
    setResponses([])
    let usageCalls = 0
    try {
      await genSvc.generate(dto, () => { usageCalls++ })
      fail('PII. 异常兜底残留不应进入模型')
    } catch (e) {
      const ex = e as { getStatus?: () => number; getResponse?: () => unknown }
      if (errCode(e) !== 'AI_INPUT_MASK_UNAVAILABLE' || ex.getStatus?.() !== 503) fail('PII. 应返回固定隐私错误码 / 503')
      const response = JSON.stringify(ex.getResponse?.())
      if (response.includes('138 0013 8000') || response.includes('姓名：测')) fail('PII. 错误响应不得回显输入')
      if (llmCallCount !== 0 || usageCalls !== 0) fail('PII. 遮盖未完成不得调用模型或记录模型用量')
      pass('PII. 合法 DTO 引擎超限 + 兜底残留 → 通用 503，无原文、模型 / 用量回调均 0')
    }
  }

  // ── 1+2. 结构性防编造 ───────────────────────────────────────────────────
  {
    setResponses([{ status: 200, content: validPolish() }])
    const resume = await genSvc.generate(INPUT)
    if (resume.education[0].school !== '验证大学' || resume.experience[0].company !== '验证科技公司'
      || resume.experience[0].role !== '前端实习生' || resume.certificates[0] !== '英语六级') {
      fail('2. 事实字段未逐字保留')
    }
    if (resume.education.length !== 1 || resume.experience.length !== 1 || resume.projects.length !== 1) {
      fail('2. 条目数量与输入不一致')
    }
    if (!resume.experience[0].description.includes('组件库')) fail('2. 润色描述未生效')
    pass('1+2. 合法润色:事实字段逐字保留,条目数不变,描述润色生效')

    // LLM 试图多塞一条经历(编造) → 长度漂移 → 重试一次 → 仍坏 → 明确失败
    const fabricated = validPolish((o) => { (o['experienceDesc'] as string[]).push('我编造的第二段经历') })
    setResponses([{ status: 200, content: fabricated }, { status: 200, content: fabricated }])
    try {
      await genSvc.generate(INPUT)
      fail('1. 长度漂移应失败')
    } catch (e) {
      if (errCode(e) !== 'AI_GENERATE_INVALID_OUTPUT') fail(`1. 期望 AI_GENERATE_INVALID_OUTPUT,实际 ${errCode(e)}`)
      if (llmCallCount !== 2) fail(`1. 应重试一次(2 次调用),实际 ${llmCallCount}`)
      pass('1. LLM 多塞经历条目 → 判非法重试,两次仍坏 → 明确失败(不出半截简历)')
    }
  }

  // ── 3. 合规拦截词:润色回退原文 ─────────────────────────────────────────
  {
    const dirty = validPolish((o) => {
      (o['experienceDesc'] as string[])[0] = `表现优秀,${jw('保', '录用')}没问题`
    })
    setResponses([{ status: 200, content: dirty }])
    const resume = await genSvc.generate(INPUT)
    if (resume.experience[0].description.includes(jw('保', '录用'))) fail('3. 拦截词进入简历')
    if (resume.experience[0].description !== INPUT.experience[0].description.trim()) fail('3. 未回退用户原文')
    pass('3. 润色命中拦截词 → 丢弃润色,回退用户原文')
  }

  // ── F3. 2026-11-12：生成不再把简介、描述、技能截成半句 ────────────────
  {
    const sentence = '熟悉门店日常运营并保持货架整洁。'
    const summary320 = sentence.repeat(20)
    const desc700 = '负责门店货架整理与收银交接。'.repeat(50)
    const skill60 = '熟悉门店的收银对账。'.repeat(6)
    if (summary320.length !== 320 || desc700.length !== 700 || skill60.length !== 60) {
      fail(`F3 生成夹具长度不对 ${summary320.length}/${desc700.length}/${skill60.length}`)
    }
    const longInput: ResumeGenerateInput = {
      ...INPUT,
      selfIntro: '短简介',
      experience: [{ company: '临安青禾茶饮店', role: '店员', description: '负责门店货架整理。' }],
      skills: ['收银'],
    }
    setResponses([{ status: 200, content: JSON.stringify({
      summary: summary320,
      educationDesc: [''],
      experienceDesc: [desc700],
      projectDesc: [''],
      skillsPolished: [skill60],
    }) }])
    const polished = await genSvc.generate(longInput)
    if (polished.summary !== summary320) fail(`F3. 润色简介应完整保留 320 字，实际 ${polished.summary.length}`)
    if (polished.experience[0].description !== desc700) fail(`F3. 润色描述应完整保留 700 字，实际 ${polished.experience[0].description.length}`)
    if (polished.skills[0] !== skill60) fail(`F3. 润色技能应完整保留 60 字，实际 ${polished.skills[0]?.length ?? 0}`)
    pass('F3. 生成润色：简介 320 字、描述 700 字、技能 60 字完整保留')

    const fallbackInput: ResumeGenerateInput = {
      ...longInput,
      selfIntro: summary320,
      experience: [{ company: '临安青禾茶饮店', role: '店员', description: desc700 }],
      skills: [skill60],
    }
    setResponses([{ status: 200, content: JSON.stringify({
      summary: '',
      educationDesc: [''],
      experienceDesc: [''],
      projectDesc: [''],
      skillsPolished: [''],
    }) }])
    const fallback = await genSvc.generate(fallbackInput)
    if (fallback.summary !== summary320) fail(`F3. 本人简介被截断，实际 ${fallback.summary.length} 字`)
    if (fallback.experience[0].description !== desc700) fail(`F3. 本人描述被截断，实际 ${fallback.experience[0].description.length} 字`)
    if (fallback.skills[0] !== skill60) fail(`F3. 本人技能被截断，实际 ${fallback.skills[0]?.length ?? 0} 字`)
    pass('F3. 生成原文回退：简介 320 字、描述 700 字、技能 60 字完整保留')

    const note = '（内容过长，后面的部分请以原件为准）'
    setResponses([{ status: 200, content: JSON.stringify({
      summary: '',
      educationDesc: [''],
      experienceDesc: ['整'.repeat(24001)],
      projectDesc: [''],
      skillsPolished: ['收银'],
    }) }])
    const clipped = await genSvc.generate(longInput)
    const got = clipped.experience[0].description
    if (got.length !== 24000 || !got.endsWith(note) || !got.startsWith('整')) {
      fail(`F3. 生成描述超过 24000 应截到 24000 并带说明，实际 ${got.length} 字`)
    }
    pass('F3. 生成单字段超过 24000 仍按 fitResumeToDocLimits 截断并写明内容过长')
  }

  // ── 3b. 职务可不填（10/6）：照样生成、职务保持为空、润色不许补出职务 ────────────
  {
    const { plainToInstance } = await import('class-transformer')
    const { validate } = await import('class-validator')
    const { ResumeGenExperienceDto } = await import('../src/ai/dto/resume-generate.dto')
    for (const raw of [
      { company: '青序门店', role: '', description: '负责门店日常运营' },
      { company: '青序门店', description: '负责门店日常运营' },
      { company: '青序门店', role: null, description: '负责门店日常运营' },
    ]) {
      const dto = plainToInstance(ResumeGenExperienceDto, raw)
      const errors = await validate(dto)
      if (errors.length > 0) fail(`3b. 空职务应通过校验：${JSON.stringify(raw)} → ${errors.map((x) => x.property).join(',')}`)
      if (dto.role !== '') fail(`3b. 空职务应规整为空字符串，实际 ${JSON.stringify(dto.role)}`)
    }
    const tooLong = await validate(plainToInstance(ResumeGenExperienceDto, { company: '青序门店', role: 'x'.repeat(61), description: '负责门店日常运营' }))
    if (tooLong.length === 0) fail('3b. 职务超过 60 字仍应拒绝')
    pass('3b. DTO 接受空 / 缺省 / null 职务并规整为空字符串，超长仍拒绝')

    const emptyRoleInput: ResumeGenerateInput = {
      ...INPUT,
      experience: [{ company: '青序门店', role: '', description: '负责门店日常运营' }],
    }
    const mock = await new MockAiProvider().generateResume(emptyRoleInput)
    if (mock.resume?.experience[0]?.role !== '') fail(`3b. mock 产出职务应为空，实际 ${JSON.stringify(mock.resume?.experience[0]?.role)}`)
    pass('3b. mock provider：空职务照样生成，experience[0].role === \'\'')

    // 模型在职务为空的那条润色里编出「店长」→ 丢弃润色、回落用户原文；职务仍为空。
    setResponses([{ status: 200, content: validPolish((o) => { (o['experienceDesc'] as string[])[0] = '担任店长，全面负责门店日常运营与团队管理。' }) }])
    const fabricatedTitle = await genSvc.generate(emptyRoleInput)
    if (fabricatedTitle.experience[0].role !== '') fail('3b. 产出职务应保持为空')
    if (fabricatedTitle.experience[0].description !== '负责门店日常运营') fail(`3b. 编出职务应回落原文，实际 ${fabricatedTitle.experience[0].description}`)
    if (fabricatedTitle.experience[0].description.includes('店长')) fail('3b. 编造的职务进入了简历')
    pass('3b. 职务为空时润色编出「店长」→ 丢弃润色、回落用户原文')

    // 不带职务的润色照常保留。
    setResponses([{ status: 200, content: validPolish((o) => { (o['experienceDesc'] as string[])[0] = '负责门店日常运营，保持货架整洁与收银顺畅。' }) }])
    const cleanPolish = await genSvc.generate(emptyRoleInput)
    if (cleanPolish.experience[0].description !== '负责门店日常运营，保持货架整洁与收银顺畅。') fail('3b. 不含职务的润色应保留')
    pass('3b. 职务为空、润色不含职务 → 润色照常保留')

    // 输入里写了职务，润色里提到同一职务是允许的。
    const withRole: ResumeGenerateInput = { ...INPUT, experience: [{ company: '青序门店', role: '店长', description: '负责门店日常运营' }] }
    setResponses([{ status: 200, content: validPolish((o) => { (o['experienceDesc'] as string[])[0] = '作为店长负责门店日常运营与排班。' }) }])
    const roleKept = await genSvc.generate(withRole)
    if (!roleKept.experience[0].description.includes('作为店长')) fail('3b. 输入已有的职务不应被当成编造')
    pass('3b. 输入写了「店长」，润色提到店长照常保留')
  }

  // ── 4. 未配置 → 明确失败 ───────────────────────────────────────────────
  try {
    await genSvcOff.generate(INPUT)
    fail('4. 未配置应失败')
  } catch (e) {
    if (errCode(e) !== 'AI_PROVIDER_NOT_CONFIGURED') fail(`4. 期望 AI_PROVIDER_NOT_CONFIGURED,实际 ${errCode(e)}`)
    pass('4. 未配置 → AI_PROVIDER_NOT_CONFIGURED(不 fallback mock)')
  }

  // ── 5+8. mock provider:防编造契约 + missingHints ──────────────────────
  const mockProvider = new MockAiProvider()
  {
    const out = await mockProvider.generateResume!(INPUT)
    if (out.status !== 'completed' || !out.resume) fail('8. mock 生成失败')
    if (out.resume.education[0].school !== '验证大学' || out.resume.certificates[0] !== '英语六级') {
      fail('8. mock 事实字段未逐字保留')
    }
    pass('8. mock provider 同一防编造契约(事实字段逐字复制)')

    const bare: ResumeGenerateInput = {
      basic: { name: '裸用户' }, intention: { position: '操作工' },
      education: [], experience: [], projects: [], skills: [], certificates: [],
    }
    const bareOut = await mockProvider.generateResume!(bare)
    const hints = bareOut.missingHints ?? []
    if (!hints.some((h) => h.includes('联系方式')) || !hints.some((h) => h.includes('教育经历'))) {
      fail(`5. missingHints 缺失: ${JSON.stringify(hints)}`)
    }
    pass('5. 缺联系方式/教育经历 → missingHints 确定性提示(AI 不代填)')
  }

  // ── 6. AiService 持久化 + 匿名令牌门禁 ─────────────────────────────────
  const prisma = new PrismaService()
  await prisma.onModuleInit()
  const storage = new StorageService()
  const audit = new AuditService(prisma)
  const files = new FilesService(prisma, audit, storage)
  const pdf = new ResumePdfService()
  const emptyStub = {} as never
  const logStub = { record: () => {} } as never
  const ai = new AiService(
    mockProvider as never, // mockProvider（AI_PROVIDER=mock → this.provider）
    emptyStub, emptyStub, emptyStub, emptyStub, emptyStub, // 其余 provider 桩
    emptyStub, // llmResumeProvider
    logStub,   // logService
    emptyStub, // llmConfig
    emptyStub, // llmChat
    emptyStub, // resumeExtraction
    pdf,       // resumePdf
    files,     // files
    prisma,
    audit as never,
  )

  const createdTaskIds: string[] = []
  const createdFileIds: string[] = []
  const createdEndUserIds: string[] = []
  let callers: TakeawayCallers | undefined
  try {
    const from = callers = await takeawayCallers(prisma)
    const out = await ai.submitResumeGenerate(INPUT, null)
    createdTaskIds.push(out.taskId)
    if (out.status !== 'completed' || !out.accessToken) fail('6. 匿名生成应返回一次性 accessToken')
    const row = await prisma.aiResumeResult.findUnique({ where: { taskId_kind: { taskId: out.taskId, kind: 'generate' } } })
    if (!row) fail('6. 未落库 kind=generate')
    if (!row.accessTokenHash || row.accessTokenHash.length !== 64) fail('6. accessTokenHash 异常')
    if (row.payloadJson.includes(out.accessToken)) fail('6. payloadJson 泄露明文 token')
    if (!row.expiresAt) fail('6. 未设置留存窗口 expiresAt')
    pass('6a. kind=generate 落库;DB 只存 hash;payload 无明文 token;有留存窗口')

    const readBack = await ai.getResumeGenerate(out.taskId, { endUserId: null, accessToken: out.accessToken })
    if (readBack.resume?.basic.name !== '验证用户') fail('6. 正确 token 读取失败')
    try {
      await ai.getResumeGenerate(out.taskId, { endUserId: null, accessToken: 'wrong-token' })
      fail('6. 错 token 应拒绝')
    } catch (e) {
      if (errCode(e) !== 'AI_TASK_NOT_FOUND') fail(`6. 期望 AI_TASK_NOT_FOUND,实际 ${errCode(e)}`)
    }
    try {
      await ai.getResumeGenerate(out.taskId, { endUserId: null, accessToken: null })
      fail('6. 无 token 应拒绝')
    } catch (e) {
      if (errCode(e) !== 'AI_TASK_NOT_FOUND') fail(`6. 期望 AI_TASK_NOT_FOUND,实际 ${errCode(e)}`)
    }
    pass('6b. 正确 token 可读;错 token / 无 token → AI_TASK_NOT_FOUND')

    // ── 7. PDF 导出(真实文件 + FileObject + 签名 URL)────────────────────
    const exportFrom = async (headers: Record<string, string>) => {
      const result = await from.run(headers, () => ai.exportGeneratedResume(readBack.resume!, null, null, 'pdf', undefined, undefined, false, { taskId: out.taskId }))
      createdFileIds.push(result.fileId)
      return result
    }
    const exported = await exportFrom(from.kiosk)
    if (exported.pageCount < 1) fail('7. 页数异常')
    if (exported.filename.includes('13800000000')) fail('7. 文件名泄露手机号')
    if (!exported.signedUrl.includes('expires=') && !exported.signedUrl.includes('sig=') && !exported.signedUrl.includes('Signature')) {
      fail(`7. signedUrl 非签名 URL: ${exported.signedUrl.slice(0, 80)}`)
    }
    const exportTtlProblem = takeawayTtlProblem(exported)
    if (exportTtlProblem) fail(`7. 扫码带走：${exportTtlProblem}`)
    pass('7. 一体机导出：扫码带走的下载地址 10 分钟，打印链接仍约 30 分钟')
    for (const { label, headers } of [{ label: '小程序与本人手机', headers: from.phone }, ...from.unverified]) {
      const problem = takeawayTtlProblem(await exportFrom(headers), Date.now(), 30)
      if (problem) fail(`7. ${label}导出：${problem}`)
    }
    pass(`7. 小程序与本人手机导出照旧约 30 分钟；${from.unverified.length} 种验不过的终端头同样按不是一体机处理`)
    const fileRow = await prisma.fileObject.findUnique({ where: { id: exported.fileId } })
    if (!fileRow) fail('7. FileObject 未落库')
    // 匿名导出无会员归属,仍走 system_short 短期保存;会员导出在 7b 覆盖账号资产策略。
    if (fileRow.purpose !== 'resume_upload' || !['sensitive', 'highly_sensitive'].includes(fileRow.sensitiveLevel)) {
      fail(`7. purpose/sensitiveLevel 错误: ${fileRow.purpose}/${fileRow.sensitiveLevel}`)
    }
    if (fileRow.retentionPolicy !== 'system_short') {
      fail(`7. 匿名导出应保持 system_short,实际 ${fileRow.retentionPolicy}`)
    }
    const ttlMs = fileRow.expiresAt.getTime() - Date.now()
    if (ttlMs <= 0 || ttlMs > 24 * 60 * 60 * 1000) fail(`7. 敏感文件 TTL 异常: ${Math.round(ttlMs / 3600_000)}h`)
    const buf = await storage.getObject(fileRow.storageKey)
    if (!buf.subarray(0, 4).equals(Buffer.from('%PDF', 'latin1'))) fail('7. 产物不是 PDF')
    if (buf.length < 2000) fail('7. PDF 过小,疑似未嵌中文字体')
    pass(`7. 真实 PDF(${exported.pageCount} 页,${Math.round(buf.length / 1024)}KB,中文字体内嵌);FileObject sensitive 短 TTL;文件名无手机号;签名 URL`)

    // ── 7b. 会员确认版导出: optimized + sourceFileId + 长期保存策略 ─────
    const endUser = await prisma.endUser.create({
      data: {
        phoneHash: `verify-resume-generate-${randomUUID()}`,
        phoneEnc: `verify-phone-${randomUUID()}`,
        nickname: '验证会员',
      },
    })
    createdEndUserIds.push(endUser.id)
    const source = await files.upload({
      buffer: Buffer.from('%PDF-verify-member-source-resume'),
      filename: 'member-source-resume.pdf',
      mimeType: 'application/pdf',
      purpose: 'resume_upload',
      uploaderId: null,
      endUserId: endUser.id,
      createdBy: 'verify_resume_generate',
    })
    createdFileIds.push(source.fileId)
    const sourceRow = await prisma.fileObject.findUnique({ where: { id: source.fileId } })
    if (!sourceRow) fail('7b. 源文件未落库')
    if (sourceRow.assetCategory !== 'original' || sourceRow.sourceFileId !== null) {
      fail(`7b. 普通上传默认分类错误: ${sourceRow.assetCategory}/${sourceRow.sourceFileId}`)
    }
    try {
      await files.updateRetention(source.fileId, { kind: 'member', endUserId: endUser.id }, {
        retentionPolicy: 'long_term',
        consentVersion: CURRENT_RETENTION_CONSENT_VERSION,
      })
      fail('7b. 原始文件不应允许长期保存')
    } catch (e) {
      if (errCode(e) !== 'RETENTION_LONG_TERM_ORIGINAL_FORBIDDEN') {
        fail(`7b. 原始文件长期保存应被拒绝,实际 ${errCode(e)}`)
      }
    }

    const parsed = await ai.submitResumeParse({
      fileId: source.fileId,
      fileName: 'member-source-resume.pdf',
      fileFormat: 'pdf',
      source: 'upload',
    }, endUser.id)
    createdTaskIds.push(parsed.taskId)
    const resolvedSourceFileId = await ai.resolveExportSourceFileId(parsed.taskId, { endUserId: endUser.id, accessToken: null })
    if (resolvedSourceFileId !== source.fileId) fail(`7b. sourceFileId 推导失败: ${resolvedSourceFileId}`)

    const memberExported = await ai.exportGeneratedResume(readBack.resume!, endUser.id, resolvedSourceFileId, 'pdf', undefined, undefined, false, { taskId: out.taskId })
    createdFileIds.push(memberExported.fileId)
    const memberExportRow = await prisma.fileObject.findUnique({ where: { id: memberExported.fileId } })
    if (!memberExportRow) fail('7b. 会员导出文件未落库')
    if (memberExportRow.assetCategory !== 'optimized') fail(`7b. 导出文件分类应为 optimized,实际 ${memberExportRow.assetCategory}`)
    if (memberExportRow.sourceFileId !== source.fileId) fail(`7b. 导出文件 sourceFileId 错误: ${memberExportRow.sourceFileId}`)
    const longTerm = await files.updateRetention(memberExported.fileId, { kind: 'member', endUserId: endUser.id }, {
      retentionPolicy: 'long_term',
      consentVersion: CURRENT_RETENTION_CONSENT_VERSION,
    })
    if (longTerm.file.retentionPolicy !== 'long_term' || longTerm.file.expiresAt !== null) {
      fail('7b. optimized 导出文件未能设置长期保存')
    }
    pass('7b. 会员确认版导出写入 optimized/sourceFileId,允许本人设置长期保存;原始文件仍禁止长期保存')

    const missingSourceParsed = await ai.submitResumeParse({
      fileId: `missing-${randomUUID()}`,
      fileName: 'missing-source-resume.pdf',
      fileFormat: 'pdf',
      source: 'upload',
    }, endUser.id)
    createdTaskIds.push(missingSourceParsed.taskId)
    const missingSourceFileId = await ai.resolveExportSourceFileId(missingSourceParsed.taskId, { endUserId: endUser.id, accessToken: null })
    if (missingSourceFileId !== null) fail(`7b. 源文件不存在时应回退 null,实际 ${missingSourceFileId}`)

    const otherEndUser = await prisma.endUser.create({
      data: {
        phoneHash: `verify-resume-generate-other-${randomUUID()}`,
        phoneEnc: `verify-phone-other-${randomUUID()}`,
        nickname: '验证会员B',
      },
    })
    createdEndUserIds.push(otherEndUser.id)
    const otherSource = await files.upload({
      buffer: Buffer.from('%PDF-verify-other-member-source-resume'),
      filename: 'other-member-source-resume.pdf',
      mimeType: 'application/pdf',
      purpose: 'resume_upload',
      uploaderId: null,
      endUserId: otherEndUser.id,
      createdBy: 'verify_resume_generate',
    })
    createdFileIds.push(otherSource.fileId)
    const crossUserParsed = await ai.submitResumeParse({
      fileId: otherSource.fileId,
      fileName: 'other-member-source-resume.pdf',
      fileFormat: 'pdf',
      source: 'upload',
    }, endUser.id)
    createdTaskIds.push(crossUserParsed.taskId)
    const crossUserSourceFileId = await ai.resolveExportSourceFileId(crossUserParsed.taskId, { endUserId: endUser.id, accessToken: null })
    if (crossUserSourceFileId !== null) fail(`7b. 他人源文件应回退 null,实际 ${crossUserSourceFileId}`)
    pass('7b+. 源文件不存在或归属不匹配时 sourceFileId 回退 null,不阻断导出')

    const unlinkedExported = await ai.exportGeneratedResume(readBack.resume!, endUser.id, null, 'pdf', undefined, undefined, false, { taskId: out.taskId })
    createdFileIds.push(unlinkedExported.fileId)
    const unlinkedRow = await prisma.fileObject.findUnique({ where: { id: unlinkedExported.fileId } })
    if (!unlinkedRow) fail('7c. 未关联导出文件未落库')
    if (unlinkedRow.assetCategory !== 'optimized' || unlinkedRow.sourceFileId !== null) {
      fail(`7c. 未带 task/source 导出应为 optimized/null,实际 ${unlinkedRow.assetCategory}/${unlinkedRow.sourceFileId}`)
    }

    try {
      await files.updateRetention(exported.fileId, { kind: 'member', endUserId: endUser.id }, {
        retentionPolicy: 'long_term',
        consentVersion: CURRENT_RETENTION_CONSENT_VERSION,
      })
      fail('7d. 匿名/system 导出不应允许会员设置长期保存')
    } catch (e) {
      if (errCode(e) !== 'FILE_ACCESS_DENIED') fail(`7d. 匿名/system 导出长期保存应拒绝,实际 ${errCode(e)}`)
    }
    pass('7c/7d. 无源文件导出仍为 optimized/null;匿名 system 文件不可被会员设置长期保存')

    console.log('\n=== ALL PASS ===')
  } finally {
    for (const fid of createdFileIds) {
      const row = await prisma.fileObject.findUnique({ where: { id: fid } })
      if (row) {
        await storage.deleteObject(row.storageKey).catch(() => undefined)
        await prisma.fileObject.delete({ where: { id: fid } }).catch(() => undefined)
      }
    }
    await callers?.dispose().catch(() => undefined)
    await prisma.aiResumeResult.deleteMany({ where: { taskId: { in: createdTaskIds } } }).catch(() => undefined)
    await prisma.auditLog.deleteMany({ where: { targetId: { in: [...createdTaskIds, ...createdFileIds] } } }).catch(() => undefined)
    await prisma.endUser.deleteMany({ where: { id: { in: createdEndUserIds } } }).catch(() => undefined)
    server.close()
    await prisma.onModuleDestroy?.()
  }
}

main().catch((e) => {
  console.error('VERIFY FAILED:', e.message)
  process.exit(1)
})
