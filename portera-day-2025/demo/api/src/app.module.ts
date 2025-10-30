import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';
import { AuthModule } from './auth/auth.module';
import { CatsModule } from './cats/cats.module';
import { NewsletterModule } from './newsletter/newsletter.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(databaseConfig),
    AuthModule,
    CatsModule,
    NewsletterModule,
  ],
})
export class AppModule { }
