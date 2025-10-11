import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cat } from '../entities/cat.entity';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';
import { NewsletterSubscriber } from 'src/entities/newsletter-subscriber.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cat, NewsletterSubscriber])],
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule { }
