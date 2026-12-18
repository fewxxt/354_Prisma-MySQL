import 'reflect-metadata';
import { StandardSchemaValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { z } from 'zod';
import { AppModule } from './app.module.js';

async function bootstrap() {
  z.config(z.locales.th());
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.enableVersioning({ type: VersioningType.URI });
  await app.listen(3000);
}

bootstrap();