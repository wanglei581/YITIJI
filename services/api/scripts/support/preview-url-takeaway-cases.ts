/**
 * GET /files/:id/preview-url 的有效期（verify:resume-report-export 调用）。
 *
 * 规格：一体机的请求，下载地址约 10 分钟；其余请求（小程序、本人手机与电脑、验不过的终端头）
 * 与没有这条封顶时一样约 30 分钟。打印链接与 download-url 任何时候都约 30 分钟。
 *
 * 真实 Nest 路由、AiRequestContextMiddleware、TerminalSessionService、FilesController、FilesService。
 */
import { Module, type MiddlewareConsumer, type NestModule } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { JwtService } from '@nestjs/jwt'
import { AiRequestContextMiddleware } from '../../src/ai/usage/ai-request-context.middleware'
import { AuditService } from '../../src/audit/audit.service'
import { JwtAuthGuard } from '../../src/common/guards/jwt-auth.guard'
import { RolesGuard } from '../../src/common/guards/roles.guard'
import { RedisService } from '../../src/common/redis/redis.service'
import { FilesController } from '../../src/files/files.controller'
import { FilesService } from '../../src/files/files.service'
import { PrismaService } from '../../src/prisma/prisma.service'
import { TerminalSessionService } from '../../src/terminals/terminal-session.service'
import type { RequestHeaders, TakeawayCallers } from './takeaway-callers'
import { takeawayTtlProblem } from './takeaway-ttl'

interface AccessUrlReply {
  status: number
  body: { data?: { url: string; expiresAt: string; printFileUrl?: string }; error?: { code?: string } }
}

export async function verifyPreviewUrlTakeaway(args: {
  prisma: PrismaService
  files: FilesService
  audit: AuditService
  callers: TakeawayCallers
  endUserId: string
  fileId: string
  assert: (condition: unknown, message: string) => void
}): Promise<void> {
  const { prisma, files, audit, callers, endUserId, fileId, assert } = args

  @Module({
    controllers: [FilesController],
    providers: [
      { provide: FilesService, useValue: files },
      { provide: AuditService, useValue: audit },
      { provide: JwtService, useValue: callers.jwt },
      { provide: RedisService, useValue: callers.redis },
      { provide: PrismaService, useValue: prisma },
      { provide: TerminalSessionService, useValue: callers.sessions },
      AiRequestContextMiddleware,
      JwtAuthGuard,
      RolesGuard,
    ],
  })
  class PreviewUrlModule implements NestModule {
    configure(consumer: MiddlewareConsumer): void {
      consumer.apply(AiRequestContextMiddleware).forRoutes('*path')
    }
  }

  const app = await NestFactory.create(PreviewUrlModule, { logger: false, abortOnError: false })
  app.setGlobalPrefix('api/v1')
  await app.listen(0, '127.0.0.1')
  const base = `http://127.0.0.1:${(app.getHttpServer().address() as { port: number }).port}/api/v1/files/${fileId}`
  const ask = async (path: 'preview-url' | 'download-url', headers: RequestHeaders): Promise<AccessUrlReply> => {
    const response = await fetch(`${base}/${path}`, { headers })
    return { status: response.status, body: await response.json() as AccessUrlReply['body'] }
  }
  const problem = (reply: AccessUrlReply, minutes: number): string | null => {
    if (reply.status !== 200 || !reply.body.data) return `HTTP ${reply.status} ${reply.body.error?.code ?? ''}`
    const { url, expiresAt, printFileUrl } = reply.body.data
    if (!printFileUrl) return '回包没有打印链接'
    return takeawayTtlProblem({ signedUrl: url, expiresAt, printFileUrl }, Date.now(), minutes)
  }
  const terminalLookups = () => callers.lookups().filter((key) => key.startsWith('term:session:')).length
  const memberLookups = () => callers.lookups().filter((key) => key.startsWith('member:session:')).length
  const member = callers.member(endUserId)

  try {
    const kiosk = problem(await ask('preview-url', { ...member, ...callers.kiosk }), 10)
    assert(kiosk === null, `预览地址：一体机的请求约 10 分钟，打印链接仍约 30 分钟（${kiosk ?? '合格'}）`)

    const [terminalBefore, memberBefore] = [terminalLookups(), memberLookups()]
    const phone = problem(await ask('preview-url', { ...member, ...callers.phone }), 30)
    assert(phone === null, `预览地址：小程序与本人手机的请求照旧约 30 分钟（${phone ?? '合格'}）`)
    assert(
      terminalLookups() === terminalBefore && memberLookups() === memberBefore + 1,
      '预览地址：小程序与本人手机的请求不多查终端、也不多查一次登录会话',
    )

    for (const { label, headers } of callers.unverified) {
      const unverified = problem(await ask('preview-url', { ...member, ...headers }), 30)
      assert(unverified === null, `预览地址：${label}，按不是一体机处理，照旧约 30 分钟（${unverified ?? '合格'}）`)
    }

    callers.failTerminalLookups(true)
    const unavailable = problem(await ask('preview-url', { ...member, ...callers.kiosk }), 30)
    callers.failTerminalLookups(false)
    assert(unavailable === null, `预览地址：终端会话暂时查不了，不报错，按不是一体机处理（${unavailable ?? '合格'}）`)

    const download = problem(await ask('download-url', { ...member, ...callers.kiosk }), 30)
    assert(download === null, `下载接口：一体机的请求也照旧约 30 分钟（${download ?? '合格'}）`)

    const lookupsBefore = terminalLookups()
    const anonymous = await ask('preview-url', callers.kiosk)
    assert(
      anonymous.status === 401 && anonymous.body.error?.code === 'AUTH_REQUIRED' && terminalLookups() === lookupsBefore,
      '预览地址：没登录照旧 401，终端身份不能代替登录，也不去查终端',
    )
  } finally {
    // 只关监听端口：app.close() 会把调用方共用的 Prisma 一起销毁。
    await new Promise<void>((done) => app.getHttpServer().close(() => done()))
  }
}
