import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

/* ลงทะเบียน PrismaService ให้เป็นโมดูลกลาง */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}