import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllUsers(): Promise<any> {
    return this.prisma.user.findMany();
  }

  async getAllSites(): Promise<any> {
    return this.prisma.site.findMany();
  }
}