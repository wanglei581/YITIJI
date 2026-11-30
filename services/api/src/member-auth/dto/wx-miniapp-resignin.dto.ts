import { IsOptional, IsString, MaxLength } from 'class-validator'

/**
 * POST /member/auth/wx-resignin
 *
 * 只收 wx.login() 的一次性 code，用来给**已绑定**会员静默续签。
 * 不收 phoneCode / 法务版本：本端点不建号、不绑手机、不重签协议。
 */
export class WxMiniappResigninDto {
  @IsString()
  @MaxLength(512)
  code!: string

  /**
   * 客户端要续的那一位会员号。带了就必须是这个微信绑定的账号，否则 401，请本人重新登录。
   * 不带（旧版小程序）：按这个微信绑定的账号续，行为不变。
   */
  @IsOptional()
  @IsString()
  @MaxLength(64)
  expectedEndUserId?: string | null
}
