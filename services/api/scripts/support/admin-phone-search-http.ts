/**
 * 后台按手机号查人的进程内 HTTP 夹具：真实 Nest 路由、角色守卫、入参校验、异常过滤器。
 *
 * 只替换登录令牌的解析（JwtAuthGuard.canActivate），其余与 src/main.ts 同款：请求编号中间件、
 * 请求体解析、全局前缀、ValidationPipe（白名单、拒绝未登记字段、错误逐字段展开）、HttpExceptionFilter。
 * Nest 日志和直接写标准输出的内容都收进 logs()，供「日志里没有完整手机号」断言用；
 * 用之前必须先有阳性对照（logs() 里确实收到了这些请求的失败日志），否则等于没查。
 */
import {
  BadRequestException,
  ConsoleLogger,
  Logger,
  Module,
  UnauthorizedException,
  ValidationPipe,
  type ExecutionContext,
  type Provider,
  type Type,
  type ValidationError,
} from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { JwtService } from '@nestjs/jwt'
import { HttpExceptionFilter } from '../../src/common/filters/http-exception.filter'
import { JwtAuthGuard } from '../../src/common/guards/jwt-auth.guard'
import { RolesGuard } from '../../src/common/guards/roles.guard'
import { RequestIdMiddleware } from '../../src/common/middleware/request-id.middleware'
import { RedisService } from '../../src/common/redis/redis.service'
import { installBodyParsers } from '../../src/config/body-parsers'
import { PrismaService } from '../../src/prisma/prisma.service'

export interface PhoneSearchReply {
  status: number
  cacheControl: string | null
  requestId: string | null
  /** 响应头与响应体原文，查号码有没有被带出来用。 */
  raw: string
  body: Record<string, unknown> & { error?: { code?: string; message?: string } }
}

export interface PhoneSearchRequest {
  /** 不传 = 管理员；null = 不带登录令牌。 */
  as?: 'admin' | 'partner' | null
  json?: unknown
  /** 原样发出的请求体（用来发坏 JSON）。 */
  text?: string
}

export interface PhoneSearchApp {
  send(method: 'GET' | 'POST', path: string, request?: PhoneSearchRequest): Promise<PhoneSearchReply>
  logs(): string
  close(): Promise<void>
}

/** 11 位号码，位与位之间允许夹空格、连字符、点或下划线，换个写法也算带出来了。 */
export function phonePattern(phone: string): RegExp {
  return new RegExp(phone.split('').join('[\\s._-]?'))
}

function flattenValidationErrors(errors: ValidationError[], parent = ''): string[] {
  return errors.flatMap((error) => {
    const path = parent ? `${parent}.${error.property}` : error.property
    return [
      ...Object.values(error.constraints ?? {}).map((message) => `${path}: ${message}`),
      ...flattenValidationErrors(error.children ?? [], path),
    ]
  })
}

export async function startPhoneSearchApp(input: {
  controllers: Type<unknown>[]
  providers: Provider[]
  prisma: PrismaService
  adminId: string
}): Promise<PhoneSearchApp> {
  const lines: string[] = []
  const collect = (...parts: unknown[]): void => {
    lines.push(parts.map((part) => (typeof part === 'string' ? part : part instanceof Error ? part.stack ?? part.message : JSON.stringify(part))).join(' '))
  }

  const originalCanActivate = JwtAuthGuard.prototype.canActivate
  JwtAuthGuard.prototype.canActivate = async function (context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<{ headers: { authorization?: string }; user?: unknown }>()
    const role = /^Bearer (admin|partner)$/.exec(request.headers.authorization ?? '')?.[1]
    if (!role) throw new UnauthorizedException({ error: { code: 'AUTH_MISSING_TOKEN', message: '缺少 Bearer Token' } })
    request.user = { userId: input.adminId, role, orgId: null }
    return true
  }

  @Module({
    controllers: input.controllers,
    providers: [
      ...input.providers,
      { provide: PrismaService, useValue: input.prisma },
      { provide: JwtService, useValue: {} },
      { provide: RedisService, useValue: {} },
      JwtAuthGuard,
      RolesGuard,
    ],
  })
  class PhoneSearchModule {}

  const app = await NestFactory.create(PhoneSearchModule, {
    logger: { log: collect, error: collect, warn: collect, debug: collect, verbose: collect, fatal: collect },
    abortOnError: false,
    bodyParser: false,
  })
  installBodyParsers(app)
  const requestId = new RequestIdMiddleware()
  app.use(requestId.use.bind(requestId))
  app.setGlobalPrefix('api/v1')
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors) => {
      const details = flattenValidationErrors(errors)
      return new BadRequestException({ error: { code: 'VALIDATION_FAILED', message: details[0] ?? '请求参数校验失败', details } })
    },
  }))
  app.useGlobalFilters(new HttpExceptionFilter())
  await app.listen(0, '127.0.0.1')
  const base = `http://127.0.0.1:${(app.getHttpServer().address() as { port: number }).port}/api/v1`

  /** 请求期间谁直接写标准输出、标准错误，也算日志。 */
  function captureStreams(): () => void {
    const stdout = process.stdout.write
    const stderr = process.stderr.write
    const take = (chunk: unknown): boolean => { lines.push(String(chunk)); return true }
    process.stdout.write = take as typeof process.stdout.write
    process.stderr.write = take as typeof process.stderr.write
    return () => { process.stdout.write = stdout; process.stderr.write = stderr }
  }

  return {
    async send(method, path, request = {}) {
      const as = request.as === undefined ? 'admin' : request.as
      const payload = request.text ?? (request.json === undefined ? undefined : JSON.stringify(request.json))
      const release = captureStreams()
      try {
        const response = await fetch(`${base}${path}`, {
          method,
          headers: {
            ...(as ? { authorization: `Bearer ${as}` } : {}),
            ...(payload === undefined ? {} : { 'content-type': 'application/json' }),
          },
          body: payload,
        })
        const text = await response.text()
        return {
          status: response.status,
          cacheControl: response.headers.get('cache-control'),
          requestId: response.headers.get('x-request-id'),
          raw: `${JSON.stringify([...response.headers])}\n${text}`,
          body: text ? JSON.parse(text) : {},
        }
      } finally {
        release()
      }
    },
    logs: () => lines.join('\n'),
    async close() {
      // 只关监听端口：app.close() 会把调用方共用的 Prisma 一起销毁。
      await new Promise<void>((done) => app.getHttpServer().close(() => done()))
      JwtAuthGuard.prototype.canActivate = originalCanActivate
      Logger.overrideLogger(new ConsoleLogger())
    },
  }
}
