import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NewsletterSubscriber } from '../entities/newsletter-subscriber.entity';

@Injectable()
export class NewsletterService {
  constructor(
    @InjectRepository(NewsletterSubscriber)
    private newsletterRepository: Repository<NewsletterSubscriber>,
  ) { }

  async subscribe(email: string): Promise<{ message: string }> {
    try {
      const subscriber = this.newsletterRepository.create({ email });
      await this.newsletterRepository.save(subscriber);
      return { message: 'Successfully subscribed to the newsletter!' };
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        throw new ConflictException('Email already subscribed');
      }
      throw error;
    }
  }
}
