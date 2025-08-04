import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('event-counts')
  async getEventCountsByType() {
    return this.analyticsService.getEventCountsByType();
  }

  @Get('average-session-duration')
  async getAverageSessionDuration() {
    return this.analyticsService.getAverageSessionDuration();
  }
}