import { Body, Controller, Get, Header, HttpCode, HttpStatus, Param, Patch, Post, Query, UseGuards } from '@nestjs/common'
import { ApiResponse } from '../common/dto/api-response.dto'
import { CurrentUser, type AuthedUser } from '../common/decorators/current-user.decorator'
import { Roles } from '../common/decorators/roles.decorator'
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard'
import { RolesGuard } from '../common/guards/roles.guard'
import { phoneInUrlRejected } from '../common/privacy/phone-in-url'
import { AdminMemberBenefitsService } from './admin-member-benefits.service'
import { GrantBenefitDto, RevokeBenefitDto, SearchEndUserByPhoneDto } from './dto/admin-member-benefits.dto'

@Controller('admin/member-benefits')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminMemberBenefitsController {
  constructor(private readonly service: AdminMemberBenefitsService) {}

  /** @deprecated 查人改走 POST users/search，手机号放请求体。旧入口再留一个版本，只回明确的拒绝原因。 */
  @Get('users')
  searchUsersByUrl(): never {
    throw phoneInUrlRejected()
  }

  @Post('users/search')
  @HttpCode(HttpStatus.OK)
  @Header('Cache-Control', 'no-store')
  async searchUsers(@Body() body: SearchEndUserByPhoneDto, @CurrentUser() user: AuthedUser) {
    return ApiResponse.ok(await this.service.searchEndUsersByPhone(user, body.phone))
  }

  @Get()
  async list(@Query('endUserId') endUserId: string) {
    return ApiResponse.ok(await this.service.listForEndUser(endUserId))
  }

  @Post()
  async grant(@Body() dto: GrantBenefitDto, @CurrentUser() user: AuthedUser) {
    return ApiResponse.ok(await this.service.grant(user, dto))
  }

  @Patch(':id/revoke')
  async revoke(@Param('id') id: string, @Body() dto: RevokeBenefitDto, @CurrentUser() user: AuthedUser) {
    return ApiResponse.ok(await this.service.revoke(user, id, dto))
  }
}
