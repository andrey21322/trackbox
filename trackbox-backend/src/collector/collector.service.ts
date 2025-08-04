import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';

@Injectable()
export class CollectorService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly amqpConnection: AmqpConnection,
  ) {}

  async collectData(eventType: string, data: any): Promise<void> {
    await this.amqpConnection.publish('events', eventType, data);
    await this.prisma.event.create({
      data: {
        type: eventType,
        payload: JSON.stringify(data),
      },
    });
  }
}