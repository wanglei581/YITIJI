import { BadRequestException } from '@nestjs/common'

/**
 * 后台按手机号查人：手机号只放请求体（POST …/search），不放网址。
 *
 * 旧的 GET 入口再留一个版本：带着手机号来的请求当场拒绝并说明原因，不查库、不回显号码；
 * 不带手机号的查询照旧。下一个版本删旧入口时，本文件一起删。
 */
export const PHONE_IN_URL_REJECTED_CODE = 'PHONE_IN_URL_REJECTED'
export const PHONE_IN_URL_REJECTED_MESSAGE = '按手机号查找已改用新的查询方式，手机号不再放进网址，请刷新页面后重新查找'

/** 文本里有没有完整的大陆手机号。空格、连字符分隔和 86 / +86 前缀都算。 */
export function containsCnMobile(text: string | undefined): boolean {
  if (!text) return false
  return /(?<!\d)(?:\+?86)?1[3-9]\d{9}(?!\d)/.test(text.replace(/[\s-]/g, ''))
}

export function phoneInUrlRejected(): BadRequestException {
  return new BadRequestException({
    error: { code: PHONE_IN_URL_REJECTED_CODE, message: PHONE_IN_URL_REJECTED_MESSAGE },
  })
}
