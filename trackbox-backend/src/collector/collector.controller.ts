import { Controller, Post, Body } from '@nestjs/common';
import { CollectorService } from './collector.service';

@Controller('collect')
export class CollectorController {
  constructor(private readonly collectorService: CollectorService) {}

  @Post()
  async collect(@Body() body) {
    const { eventType, data } = body;
    await this.collectorService.collectData(eventType, data);
  }
}