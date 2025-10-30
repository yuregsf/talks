import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Cat } from './cat.entity';
import { User } from './user.entity';
import { AdoptionStatus } from '../enums/adoption-status.enum';

@Entity()
export class AdoptionRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Cat)
  cat: Cat;

  @Column()
  catId: number;

  @ManyToOne(() => User)
  user: User;

  @Column()
  userId: number;

  @Column()
  status: AdoptionStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column('text', { nullable: true })
  applicationNotes: string;
}
