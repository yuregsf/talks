import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, JoinColumn } from 'typeorm';
import { AdoptionRequest } from './adoption-request.entity';
import { AdoptionStatus } from '../enums/adoption-status.enum';

@Entity()
export class AdoptionHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => AdoptionRequest)
  @JoinColumn()
  adoptionRequest: AdoptionRequest;

  @Column()
  evaluatorId: number;

  @Column('text', { nullable: true })
  evaluatorNotes: string;

  @Column('float')
  score: number;

  @Column()
  status: AdoptionStatus;

  @Column('json')
  metadata: {
    competingRequests: number;
    breedRestrictions: {
      allowed: boolean;
      reason?: string;
    };
    scoreFactors: {
      historyWeight: number;
      ageWeight: number;
      requestAgeWeight: number;
    };
  };

  @CreateDateColumn()
  createdAt: Date;
}
