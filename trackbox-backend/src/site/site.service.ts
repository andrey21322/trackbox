import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SiteService {
  constructor(private readonly prisma: PrismaService) {}

  async addSite(userId: number, siteUrl: string): Promise<any> {
    return this.prisma.site.create({
      data: {
        userId,
        siteId: this.generateSiteId(),
        url: siteUrl,
      },
    });
  }

  async getSitesByUser(userId: number): Promise<any> {
    return this.prisma.site.findMany({
      where: { userId },
    });
  }

  private generateSiteId(): string {
    return Math.random().toString(36).substring(2, 15);
  }
}