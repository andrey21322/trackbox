import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async getEventCountsByType(): Promise<any> {
    return this.prisma.event.groupBy({
      by: ['type'],
      _count: {
        type: true,
      },
    });
  }

  async getAverageSessionDuration(): Promise<number> {
    const sessions = await this.prisma.session.findMany();
    const totalDuration = sessions.reduce((acc, session) => acc + (session.endTime - session.startTime), 0);
    return totalDuration / sessions.length;
  }
}