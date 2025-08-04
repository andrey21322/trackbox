import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { SiteService } from './site.service';

@Controller('site')
export class SiteController {
  constructor(private readonly siteService: SiteService) {}

  @Post('add')
  async addSite(@Body() body) {
    const { userId, siteUrl } = body;
    return this.siteService.addSite(userId, siteUrl);
  }

  @Get('user/:userId')
  async getSitesByUser(@Param('userId') userId: number) {
    return this.siteService.getSitesByUser(userId);
  }
}