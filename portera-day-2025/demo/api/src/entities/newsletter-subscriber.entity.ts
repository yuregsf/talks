import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class NewsletterSubscriber {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;
}