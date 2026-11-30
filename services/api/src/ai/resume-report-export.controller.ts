import { AiUse } from '../ai-access/ai-access.decorator'
import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  NotFoundException,
  Param,
  Post,
  Req,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Throttle } from '@nestjs/throttler'
import { createHash } from 'crypto'
import { AuditService } from '../audit/audit.service'
import { MemberPrivacyService } from '../member-privacy/member-privacy.service'
import { resolveOptionalEndUser } from '../common/auth/optional-end-user'
import { RedisService } from '../common/redis/redis.service'
import { FilesService } from '../files/files.service'
import { PRINT_ARTIFACT_URL_TTL_MS, signFileUrl } from '../files/signing'
import { kioskTakeawayMaxTtlSeconds } from '../files/takeaway-ttl'
import { formatBeijingDate } from '../common/beijing-display-time'
import { resumeExportStagingExpiresAt } from '../benefit-redemption/resume-export-gate.service'
import { PrismaService } from '../prisma/prisma.service'
import { AiService, type AiResultRequester } from './ai.service'
import type { OptimizeResumeOutput, ParseResumeOutput } from './interfaces/ai-provider.interface'
import {
  DiagnosisReportPdfService,
  type ResumeReportExportKind,
} from './resume/diagnosis-report-pdf.service'

/** 导出文件名里的日期。没有姓名时用北京时间自然日，避免跨日仍写 UTC 的前一天。 */
export function resumeReportFilenameDate(generatedAt: Date): string {
  return formatBeijingDate(generatedAt).replace(/-/g, '')
}

interface ReqLike {
  headers: Record<string, string | string[] | undefined>
}

function headerOf(req: ReqLike, name: string): string | undefined {
  const value = req.headers[name]
  if (typeof value === 'string') return value
  return Array.isArray(value) ? value[0] : undefined
}

@Controller('resume/records')
export class ResumeReportExportController {
  constructor(
    private readonly ai: AiService,
    private readonly pdf: DiagnosisReportPdfService,
    private readonly files: FilesService,
    private readonly jwt: JwtService,
    private readonly redis: RedisService,
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly privacy: MemberPrivacyService,
  ) {}

  @Post(':taskId/export')
  @Throttle({ default: { ttl: 60_000, limit: 6 } })
  @AiUse('export')

  async export(
    @Param('taskId') taskId: string,
    @Body() body: { kind?: string; benefitGrantId?: string | null } | undefined,
    @Req() req: ReqLike,
  ) {
    if (body?.kind !== 'diagnosis_report' && body?.kind !== 'change_list') {
      throw new BadRequestException({
        error: { code: 'AI_EXPORT_KIND_INVALID', message: '导出类型仅支持诊断报告或修改清单' },
      })
    }
    return this.exportAuthorized(taskId, body.kind as ResumeReportExportKind, await this.requesterOf(req), body.benefitGrantId ?? null)
  }

  private async exportAuthorized(
    taskId: string,
    kind: ResumeReportExportKind,
    requester: AiResultRequester,
    benefitGrantId: string | null,
  ) {
    const parse = await this.ai.getResumeRecord(taskId, requester)
    if (parse.status !== 'completed' || !parse.report) {
      throw new ConflictException({
        error: { code: 'AI_RESULT_NOT_READY', message: '诊断结果尚未完成，暂时无法导出' },
      })
    }

    const row = await this.prisma.aiResumeResult.findUnique({
      where: { taskId_kind: { taskId, kind: 'parse' } },
      select: { endUserId: true, accessTokenHash: true, expiresAt: true },
    })
    if (!row || !row.expiresAt || row.expiresAt.getTime() < Date.now()) throw this.notFound()

    // 契约 2：导出前必须有 resume_ai 授权（会员），并过收费开关门禁（free 放行 / charged 核销 / unavailable 拒绝）。
    // 门禁本身不扣次；只有文件真实生成后才 commit，生成失败不扣次。
    if (row.endUserId) await this.privacy.requireActiveConsent(row.endUserId, 'resume_ai')
    const optimize = await this.loadExistingOptimize(taskId, row)
    const contentHash = createHash('sha256')
      .update(JSON.stringify({ kind, report: parse.report, modules: optimize?.modules ?? null }))
      .digest('hex')
    const decision = await this.ai.assertExportAllowed({ endUserId: row.endUserId, taskId, benefitGrantId, contentHash })
    const generatedAt = new Date()
    const rendered = await this.pdf.render({
      taskId,
      kind,
      report: parse.report,
      extractionNotice: parse.extractionNotice,
      optimizeModules: optimize?.modules,
      generatedAt,
    })
    const sourceFileId = await this.resolveSourceFileId(parse, row.endUserId)
    const stage = decision.mode === 'charged' && !decision.alreadyPaid && row.endUserId
      ? { endUserId: row.endUserId, expiresAt: resumeExportStagingExpiresAt() }
      : undefined
    const uploaded = await this.files.upload({
      buffer: rendered.buffer,
      filename: this.filename(kind, optimize, generatedAt),
      mimeType: 'application/pdf',
      purpose: 'print_doc',
      sensitiveLevel: 'highly_sensitive',
      uploaderId: null,
      endUserId: row.endUserId,
      assetCategory: 'derived',
      derivationKind: 'ai_generated',
      sourceFileId,
      createdBy: 'ai_resume_diagnosis_export',
      downloadUrlMaxTtlSeconds: await kioskTakeawayMaxTtlSeconds(),
      ...(stage ? { paidExportStaging: stage } : {}),
    })

    if (stage) await this.ai.commitExportRedemption(decision, [uploaded.fileId])
    else await this.ai.commitExportRedemption(decision)
    const access = stage ? await this.files.signActiveDownload(uploaded.fileId, await kioskTakeawayMaxTtlSeconds()) : uploaded

    await this.audit.write({
      actorId: null,
      actorRole: row.endUserId ? 'enduser' : 'kiosk',
      action: 'resume.diagnosis_exported',
      targetType: 'file',
      targetId: access.fileId,
      payload: {
        taskId,
        kind,
        pageCount: rendered.pageCount,
        sizeBytes: access.sizeBytes,
        savedToDocuments: Boolean(row.endUserId),
      },
      ipAddress: null,
      userAgent: null,
      requestId: null,
    })

    return {
      fileId: access.fileId,
      filename: access.filename,
      mimeType: 'application/pdf' as const,
      sizeBytes: access.sizeBytes,
      pageCount: rendered.pageCount,
      signedUrl: access.signedUrl,
      expiresAt: access.signedUrlExpiresAt,
      printFileUrl: signFileUrl(access.fileId, PRINT_ARTIFACT_URL_TTL_MS).url,
      savedToDocuments: Boolean(row.endUserId),
      aiGenerated: true as const,
    }
  }

  private async requesterOf(req: ReqLike): Promise<AiResultRequester> {
    const member = await resolveOptionalEndUser(headerOf(req, 'authorization'), this.jwt, this.redis, this.prisma)
    if (member) return { endUserId: member.endUserId, accessToken: null }
    return { endUserId: null, accessToken: headerOf(req, 'x-resume-access-token')?.trim() || null }
  }

  private async loadExistingOptimize(
    taskId: string,
    parseOwner: { endUserId: string | null; accessTokenHash: string | null },
  ): Promise<OptimizeResumeOutput | null> {
    const row = await this.prisma.aiResumeResult.findUnique({
      where: { taskId_kind: { taskId, kind: 'optimize' } },
      select: { status: true, payloadJson: true, endUserId: true, accessTokenHash: true, expiresAt: true },
    })
    if (
      !row || row.status !== 'completed' || !row.expiresAt || row.expiresAt.getTime() < Date.now() ||
      row.endUserId !== parseOwner.endUserId || row.accessTokenHash !== parseOwner.accessTokenHash
    ) return null
    try {
      return JSON.parse(row.payloadJson) as OptimizeResumeOutput
    } catch {
      return null
    }
  }

  private async resolveSourceFileId(parse: ParseResumeOutput, endUserId: string | null): Promise<string | null> {
    if (!parse.fileId) return null
    const source = await this.prisma.fileObject.findUnique({
      where: { id: parse.fileId },
      select: { id: true, endUserId: true },
    })
    if (!source || source.endUserId !== endUserId) return null
    return source.id
  }

  private filename(kind: ResumeReportExportKind, optimize: OptimizeResumeOutput | null, generatedAt: Date): string {
    const rawName = optimize?.optimizedResume?.basic.name
    const safeName = rawName?.replace(/[\\/:*?"<>|\s]/g, '').slice(0, 20)
    const suffix = safeName || resumeReportFilenameDate(generatedAt)
    return `${kind === 'diagnosis_report' ? 'AI诊断报告' : '修改清单'}_${suffix}.pdf`
  }

  private notFound(): NotFoundException {
    return new NotFoundException({
      error: { code: 'AI_TASK_NOT_FOUND', message: '任务不存在，请重新提交简历' },
    })
  }
}
