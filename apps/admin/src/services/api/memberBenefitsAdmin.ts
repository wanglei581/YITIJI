import { API_BASE_URL, API_MODE, ApiHttpError } from './client'
import { authHeader, redirectToLogin } from '../auth'

export type AdminBenefitType = 'coupon' | 'free_quota' | 'package_entitlement' | 'ai_quota' | 'subsidy_eligibility_hint'
export type AdminAiQuotaService = 'ai_resume' | 'ai_assistant' | 'ai_interview'
export type AdminBenefitSourceType = 'platform' | 'campus' | 'gov' | 'fair' | 'partner'
export type AdminBenefitStatus = 'active' | 'used_up' | 'expired' | 'revoked'

export interface AdminEndUserSearchItem {
  endUserId: string
  phoneMasked: string
  nickname: string | null
  enabled: boolean
}

export interface AdminBenefitGrantItem {
  id: string
  endUserId: string
  phoneMasked: string
  nickname: string | null
  benefitType: AdminBenefitType
  serviceKey?: AdminAiQuotaService | null
  title: string
  description: string | null
  quantityTotal: number | null
  quantityRemaining: number | null
  status: AdminBenefitStatus
  sourceType: AdminBenefitSourceType
  validFrom: string | null
  validUntil: string | null
  createdAt: string
}

export interface GrantBenefitInput {
  endUserId: string
  benefitType: AdminBenefitType
  sourceType: AdminBenefitSourceType
  serviceKey?: AdminAiQuotaService
  title: string
  description?: string | null
  quantityTotal?: number | null
  validFrom?: string | null
  validUntil?: string | null
}

interface Envelope<T> {
  data: T
}

async function request<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: init?.method ?? 'GET',
    headers: {
      Accept: 'application/json',
      ...authHeader(),
      ...(init?.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    credentials: 'include',
    ...(init?.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
  })
  if (!res.ok) {
    let code = `HTTP_${res.status}`
    let message = res.statusText || '请求失败'
    try {
      const body = (await res.json()) as { error?: { code?: string; message?: string } }
      code = body.error?.code ?? code
      message = body.error?.message ?? message
    } catch { /* keep defaults */ }
    if (res.status === 401) redirectToLogin()
    throw new ApiHttpError(code, message, res.status)
  }
  const json = (await res.json()) as Envelope<T>
  return json.data
}

const EMPTY = { items: [], total: 0 }

export const memberBenefitsAdminApi = {
  searchUsers(phone: string): Promise<{ items: AdminEndUserSearchItem[] }> {
    if (API_MODE !== 'http') {
      return Promise.reject(new ApiHttpError(
        'DEMO_MODE_READONLY',
        '当前为 mock 模式，无法检索真实会员。请连接后端后再发放权益。',
        501,
      ))
    }
    // 手机号放请求体，不进网址。
    return request('/admin/member-benefits/users/search', { method: 'POST', body: { phone } })
  },
  list(endUserId: string): Promise<{ items: AdminBenefitGrantItem[]; total: number }> {
    if (API_MODE !== 'http' || !endUserId) return Promise.resolve(EMPTY)
    return request(`/admin/member-benefits?endUserId=${encodeURIComponent(endUserId)}`)
  },
  grant(input: GrantBenefitInput): Promise<AdminBenefitGrantItem> {
    if (API_MODE !== 'http') return Promise.reject(new ApiHttpError('MOCK_DISABLED', 'mock 模式不支持发放权益', 400))
    return request('/admin/member-benefits', { method: 'POST', body: input })
  },
  revoke(id: string, reason: string): Promise<AdminBenefitGrantItem> {
    if (API_MODE !== 'http') return Promise.reject(new ApiHttpError('MOCK_DISABLED', 'mock 模式不支持撤销权益', 400))
    return request(`/admin/member-benefits/${encodeURIComponent(id)}/revoke`, { method: 'PATCH', body: { reason } })
  },
}
