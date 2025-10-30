import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from '../../app.module';
import { createAdminSeed } from './create-admin.seed';

async function runSeed() {
  const app = await NestFactory.create(AppModule);
  const dataSource = app.get(DataSource);
  
  await createAdminSeed(dataSource);
  
  await app.close();
}

void runSeed();
