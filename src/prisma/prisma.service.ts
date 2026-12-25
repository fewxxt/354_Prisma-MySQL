import 'dotenv/config';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy { /* จัดการการเปิด-ปิดการเชื่อมต่อกับ Prisma */
  constructor() {
    const url = process.env.DATABASE_URL; /* อ่านค่า DATABASE_URL จาก .env */
    if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
    super({
      adapter: new PrismaMariaDb(url),
    });
  }

  /* เปิดการเชื่อมต่อ */
  async onModuleInit() {
    await this.$connect();
  }

  /* ปิดการเชื่อมต่อ */
  async onModuleDestroy() {
    await this.$disconnect();
  }
}