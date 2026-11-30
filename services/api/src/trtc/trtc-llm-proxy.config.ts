// ============================================================================
// 数字人语音转发检查：开关、密钥、超时、对外地址（默认关）
//
// 关着（默认）：建会话时给腾讯云的 LLMConfig 一个字节都不变，由腾讯云直接调模型。
// 开着：LLMConfig 里的地址换成我们自己的转发端点，密钥换成 TRTC_LLM_PROXY_KEY。腾讯云把
// 每一轮对话发到我们这边，遮盖、输入检查、输出检查都做完，才把整段回答交给它去念。
//
// 为什么单独成文件：启动门禁（production-runtime-gates.ts，部署预检在备份之前就用目标提交的
// 构建产物加载它）、建会话（trtc.service.ts）、转发端点三处必须用同一份判定。
// 本文件只有读 env 的纯函数，不加载词库、不发请求，启动门禁引它没有副作用。
// 任何报错都只写变量名，不回显值。
// ============================================================================

import { isLoopbackHost } from '../common/outbound/ai-endpoint-allowlist'

export interface TrtcLlmProxyEnv {
  NODE_ENV?: string
  TRTC_LLM_PROXY_ENABLED?: string
  TRTC_LLM_PROXY_KEY?: string
  TRTC_LLM_PROXY_TIMEOUT_MS?: string
  KIOSK_PUBLIC_BASE_URL?: string
  TRTC_LLM_API_KEY?: string
  AI_LLM_API_KEY?: string
}

/** 只认去掉首尾空白后恰好是 true。别的写法一律算关着；生产由启动门禁拦下，不会「以为开了其实没开」。 */
export function trtcLlmProxyEnabled(env: TrtcLlmProxyEnv = process.env): boolean {
  return env.TRTC_LLM_PROXY_ENABLED?.trim() === 'true'
}

/** 写进请求头的密钥：至少 32 个可见 ASCII 字符，中间不许有空白。 */
const KEY_SHAPE = /^[\x21-\x7e]{32,256}$/u

export function trtcLlmProxyKey(env: TrtcLlmProxyEnv = process.env): string {
  return env.TRTC_LLM_PROXY_KEY?.trim() ?? ''
}

const DEFAULT_TIMEOUT_MS = 8_000
const MIN_TIMEOUT_MS = 1_000
const MAX_TIMEOUT_MS = 20_000

/** 等上游完整回答的上限。空值、非整数、越界一律回落默认，不会变成「不限」。 */
export function trtcLlmProxyTimeoutMs(env: TrtcLlmProxyEnv = process.env): number {
  const value = Number(env.TRTC_LLM_PROXY_TIMEOUT_MS)
  return Number.isInteger(value) && value >= MIN_TIMEOUT_MS && value <= MAX_TIMEOUT_MS
    ? value
    : DEFAULT_TIMEOUT_MS
}

/** 每一轮先读开关与额度（Redis、库）。超过这个时间就不等了，直接给失败句。 */
export const TRTC_LLM_PROXY_PREPARE_LIMIT_MS = 1_500

/**
 * 写进 LLMConfig 的 Timeout（秒）。
 *
 * 腾讯云「大模型配置」页（https://cloud.tencent.com/document/product/647/115413，2026-11-29 访问）：
 * Timeout 取值 1～50 秒，**默认 3 秒**。我们要等上游说完、查完才开口，不写这一项，
 * 稍慢一点的回答就会被腾讯云先判超时。比我们自己最慢的一轮再多留 1 秒，保证失败句一定由我们先给出。
 */
export function trtcLlmProxyTencentTimeoutSeconds(env: TrtcLlmProxyEnv = process.env): number {
  return Math.ceil((TRTC_LLM_PROXY_PREPARE_LIMIT_MS + trtcLlmProxyTimeoutMs(env)) / 1000) + 1
}

/**
 * 转发端点对外的来源（协议 + 主机 + 端口），由一体机公网地址 KIOSK_PUBLIC_BASE_URL 推出：
 * 同一个站点把 /api/v1/ 反代到 API。写错、没写都返回 null，调用方一律不放行。
 * 生产只认公网 https 域名；非生产另放行本机地址，供门禁起本地服务实测。
 */
export function trtcLlmProxyOrigin(env: TrtcLlmProxyEnv = process.env): string | null {
  const configured = env.KIOSK_PUBLIC_BASE_URL?.trim()
  if (!configured) return null
  let url: URL
  try { url = new URL(configured) } catch { return null }
  if (url.username || url.password) return null
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/gu, '')
  if (isLoopbackHost(host)) {
    return env.NODE_ENV !== 'production' && /^https?:$/u.test(url.protocol) ? url.origin : null
  }
  if (url.protocol !== 'https:') return null
  // 腾讯云从公网访问：IP 字面量、没有点的主机名、内网专用后缀都到不了。
  if (!host.includes('.') || /^[\d.]+$/u.test(host) || host.includes(':')) return null
  if (/(?:^|\.)(?:localhost|local|internal|test|invalid)$/u.test(host)) return null
  return url.origin
}

/**
 * 启动时核对。合法（含关着）返回 null；不合法返回要抛出的错误，由调用方拒绝启动。
 * 用在两处：生产启动门禁，以及模块装配（任何环境，开着就必须配齐）。
 */
export function trtcLlmProxyStartupError(env: TrtcLlmProxyEnv = process.env): Error | null {
  if (!trtcLlmProxyEnabled(env)) return null
  const key = trtcLlmProxyKey(env)
  if (!KEY_SHAPE.test(key)) {
    return new Error(
      'TRTC_LLM_PROXY_KEY_INVALID: TRTC_LLM_PROXY_ENABLED=true 时 TRTC_LLM_PROXY_KEY 必须存在，且为 32–256 个可见 ASCII 字符（不含空白）',
    )
  }
  // 转发密钥要交给腾讯云；和模型密钥是同一串，等于模型密钥又发了出去。
  if ([env.TRTC_LLM_API_KEY, env.AI_LLM_API_KEY].some((value) => value?.trim() === key)) {
    return new Error('TRTC_LLM_PROXY_KEY_REUSED: TRTC_LLM_PROXY_KEY 不得与模型密钥 TRTC_LLM_API_KEY / AI_LLM_API_KEY 相同')
  }
  if (!trtcLlmProxyOrigin(env)) {
    return new Error(
      'TRTC_LLM_PROXY_BASE_URL_INVALID: TRTC_LLM_PROXY_ENABLED=true 时 KIOSK_PUBLIC_BASE_URL 必须是腾讯云能从公网访问的 https 域名',
    )
  }
  return null
}

/** 生产另查一条：开关只许不写、true 或 false。写成 TRUE、1、on 会被当成关着，等于没开转发还以为开了。 */
export function trtcLlmProxySwitchError(env: TrtcLlmProxyEnv = process.env): Error | null {
  const raw = env.TRTC_LLM_PROXY_ENABLED?.trim() ?? ''
  if (raw === '' || raw === 'true' || raw === 'false') return null
  return new Error('TRTC_LLM_PROXY_SWITCH_INVALID: TRTC_LLM_PROXY_ENABLED 只许不写、true 或 false')
}
