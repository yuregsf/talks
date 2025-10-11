import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Not, Repository } from 'typeorm';
import { Cat } from '../entities/cat.entity';
import { NewsletterSubscriber } from '../entities/newsletter-subscriber.entity';

@Injectable()
export class CatsService {
  constructor(
    @InjectRepository(Cat)
    private catRepository: Repository<Cat>,
    @InjectRepository(NewsletterSubscriber)
    private newsletterRepository: Repository<NewsletterSubscriber>,
  ) { }

  async findAll(): Promise<Cat[]> {
    return this.catRepository.find();
  }

  async create(catData: Partial<Cat>): Promise<Cat> {
    const cat = this.catRepository.create(catData);
    const savedCat = this.catRepository.save(cat);
    /*
      Processa alguma coisa
    */

    const subscribers = this.newsletterRepository.find({ where: { email: Not(Like(('%bol.com'))) } });

    for (const subscriber of await subscribers) {
      // Envia email para subscriber.email
    }

    return savedCat;
  }

  async remove(id: number): Promise<void> {
    const result = await this.catRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Cat with ID ${id} not found`);
    }
  }
}
