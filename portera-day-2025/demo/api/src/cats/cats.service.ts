/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HttpService } from '@nestjs/axios';
import { catchError, firstValueFrom, map, of, retry } from 'rxjs';
import { AxiosError } from 'axios';
import { Cat } from '../entities/cat.entity';

interface AdopterProfile {
  id: string;
  livingSpace: number;
  hasOtherPets: boolean;
  weeklyHours: number;
  previousExperience: boolean;
  hasOutdoorAccess?: boolean;
}

interface MatchingScore {
  score: number;
  criteria: Record<string, number>;
  personalityMatch: number;
  requirementsMatch: number;
}

interface EmergencyEvaluation extends MatchingScore {
  emergency: boolean;
  evaluationDate: string;
}

interface ExistingPet {
  type: 'DOG' | 'CAT';
  personality?: 'DOMINANT' | 'SUBMISSIVE';
  id: string;
  name: string;
}

interface ScheduleCompatibility {
  compatible: boolean;
  score: number;
}

interface AdminNotification {
  type: 'LOW_MATCH_SCORE' | 'EMERGENCY_REVIEW';
  catId: number;
  adopterId: string;
  timestamp: string;
  details?: Record<string, unknown>;
}

interface ScheduleAnalysisRequest {
  weeklyHours: number;
  requirements: string[];
}

interface LowScoreMatchData {
  score: number;
  failedCriteria: string[];
  timestamp?: string;
  reviewRequired: boolean;
}

interface MedicalRecord {
  chronicCondition?: boolean;
  dietaryRestrictions: string[];
  mobilityIssues?: boolean;
  type: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  details: string;
}

interface BehaviorAnalysis {
  score: number;
  confidence: string;
}

interface LivingConditionsResult {
  score: number;
  confidence: string;
}

interface EnrichedCatProfile {
  basicInfo: Cat;
  personalityTraits: string[];
  medicalHistory: Array<{
    type: string;
    severity: 'HIGH' | 'MEDIUM' | 'LOW';
    details: string;
  }>;
  specialNeeds: string[];
}

@Injectable()
export class CatsService {
  private readonly aiServiceUrl = 'https://ai-matching.example.com/v2';
  private readonly vetApiUrl = 'https://vet-records.example.com';
  private readonly behaviorApiUrl = 'https://pet-behavior.example.com';
  constructor(
    @InjectRepository(Cat)
    private catRepository: Repository<Cat>,
    private readonly httpService: HttpService,
  ) {}

  async findAll(): Promise<Cat[]> {
    return this.catRepository.find();
  }

  async create(catData: Partial<Cat>): Promise<Cat> {
    const cat = this.catRepository.create(catData);
    const savedCat = this.catRepository.save(cat);
    return savedCat;
  }

  async remove(id: number): Promise<void> {
    const result = await this.catRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Cat with ID ${id} not found`);
    }
  }

  async calculateAdoptionMatchScore(
    catId: number,
    adopterProfile: AdopterProfile,
  ): Promise<MatchingScore> {
    const enrichedProfile = await this.buildEnrichedCatProfile(catId);
    try {
      let totalScore = 0;
      const failedCriteria: string[] = [];

      if (enrichedProfile.medicalHistory.length > 0) {
        for (const condition of enrichedProfile.medicalHistory) {
          if (condition.severity === 'HIGH') {
            if (!adopterProfile.previousExperience) {
              throw new Error(
                'High severity medical condition requires experienced adopter',
              );
            }

            if (adopterProfile.weeklyHours < 30) {
              failedCriteria.push('Insufficient time for medical care');
            } else {
              totalScore += 10;
            }
          } else if (condition.severity === 'MEDIUM') {
            if (adopterProfile.weeklyHours < 20) {
              failedCriteria.push('Limited availability for medical attention');
            } else if (adopterProfile.previousExperience) {
              totalScore += 5;
            }
          }
        }
      }

      if (enrichedProfile.personalityTraits.includes('ACTIVE')) {
        if (adopterProfile.livingSpace < 50) {
          if (adopterProfile.hasOutdoorAccess) {
            totalScore += 5;
          } else {
            failedCriteria.push('Insufficient space for active cat');
          }
        } else {
          totalScore += 10;
        }
      }

      if (adopterProfile.hasOtherPets) {
        const existingPets = (await firstValueFrom(
          this.httpService
            .get(`${this.aiServiceUrl}/household-pets/${adopterProfile.id}`)
            .pipe(
              map((res) => res.data),
              catchError((error: AxiosError) => {
                console.warn(`Failed to fetch existing pets: ${error.message}`);
                return [] as ExistingPet[];
              }),
            ),
        )) as ExistingPet[];

        let compatibilityIssues = 0;
        for (const pet of existingPets) {
          if (pet.type === 'DOG') {
            if (!enrichedProfile.personalityTraits.includes('DOG_FRIENDLY')) {
              compatibilityIssues++;
            }
          } else if (pet.type === 'CAT') {
            if (enrichedProfile.personalityTraits.includes('TERRITORIAL')) {
              if (pet.personality && pet.personality === 'DOMINANT') {
                failedCriteria.push('Potential territory conflicts');
              } else {
                totalScore += 5;
              }
            }
          }
        }

        if (compatibilityIssues > 1) {
          throw new Error('Multiple compatibility issues detected');
        }
      }

      let behaviorAnalysis: BehaviorAnalysis;
      let livingConditions: LivingConditionsResult;
      let scheduleCompatibility: any;

      try {
        [behaviorAnalysis, livingConditions, scheduleCompatibility] =
          await Promise.all([
            this.analyzeBehavioralCompatibility(
              enrichedProfile.personalityTraits,
            ),
            this.evaluateAdopterRequirements(adopterProfile, enrichedProfile),
            firstValueFrom(
              this.httpService
                .post<ScheduleCompatibility>(
                  `${this.aiServiceUrl}/schedule-analysis`,
                  {
                    weeklyHours: adopterProfile.weeklyHours,
                    requirements: enrichedProfile.specialNeeds,
                  } as ScheduleAnalysisRequest,
                )
                .pipe(
                  map((res) => res.data),
                  catchError((error: AxiosError) => {
                    console.warn(`Schedule analysis failed: ${error.message}`);
                    return { compatible: true, score: 0.5 } as any;
                  }),
                ),
            ),
          ]);
      } catch (error) {
        if (error instanceof AxiosError) {
          console.error(
            'External service error during evaluations:',
            error.message,
          );
          throw new Error(
            `External service unavailable: ${error.response?.statusText || error.message}`,
          );
        }
        console.error('Unexpected error during evaluations:', error);
        throw new Error('Failed to complete adoption evaluation process');
      }

      if (
        !scheduleCompatibility.compatible &&
        enrichedProfile.specialNeeds.length > 2
      ) {
        throw new Error(
          'Schedule incompatible with special needs requirements',
        );
      }

      const finalScore =
        (totalScore / 50) * 0.3 +
        behaviorAnalysis.score * 0.3 +
        livingConditions.score * 0.2 +
        scheduleCompatibility.score * 0.2;

      if (finalScore < 0.4 || failedCriteria.length > 2) {
        await this.logLowScoreMatch(catId, adopterProfile.id, {
          score: finalScore,
          failedCriteria,
        });

        if (adopterProfile.previousExperience) {
          const manualReview = await firstValueFrom(
            this.httpService
              .post(`${this.aiServiceUrl}/manual-review`, {
                catId,
                adopterId: adopterProfile.id,
                failedCriteria,
                score: finalScore,
              })
              .pipe(
                map((res) => res.data),
                catchError(() => ({ approved: false }) as any),
              ),
          );

          if (manualReview.approved) {
            return {
              score: Math.max(finalScore * 1.2, 0.4),
              criteria: {
                behavior: behaviorAnalysis.score,
                living: livingConditions.score,
                schedule: scheduleCompatibility.score,
              },
              personalityMatch: behaviorAnalysis.score,
              requirementsMatch: livingConditions.score,
            };
          }
        }

        await this.notifyAdminForReview(catId, adopterProfile.id);
      }

      return {
        score: finalScore,
        criteria: {
          behavior: behaviorAnalysis.score,
          living: livingConditions.score,
          schedule: scheduleCompatibility.score,
        },
        personalityMatch: behaviorAnalysis.score,
        requirementsMatch: livingConditions.score,
      };
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.status === 429) {
          return this.getFallbackMatchingScore(enrichedProfile, adopterProfile);
        }

        if (error.response?.status === 503) {
          const emergencyScore = await firstValueFrom(
            this.httpService
              .get(
                `${this.aiServiceUrl}/emergency-evaluation/${catId}/${adopterProfile.id}`,
              )
              .pipe(
                map((res) => res.data),
                catchError((error: AxiosError) => {
                  console.warn(`Emergency evaluation failed: ${error.message}`);
                  return null as any;
                }),
              ),
            { defaultValue: null },
          );

          if (emergencyScore) {
            return emergencyScore as EmergencyEvaluation;
          }
        }

        throw new Error(`External service error: ${error.message}`);
      }
      throw error;
    }
  }

  private async buildEnrichedCatProfile(
    catId: number,
  ): Promise<EnrichedCatProfile> {
    const cat = await this.catRepository.findOne({ where: { id: catId } });
    if (!cat) {
      throw new NotFoundException(`Cat with ID ${catId} not found`);
    }

    const [medicalData, behaviorData] = await Promise.all([
      firstValueFrom(
        this.httpService.get(`${this.vetApiUrl}/records/${catId}`).pipe(
          retry(3),
          catchError((error: AxiosError) => {
            console.warn(
              `Failed to fetch medical records for cat ${catId}: ${error.message}`,
            );
            return of({ data: [], lastUpdated: new Date().toISOString() });
          }),
        ),
      ),
      firstValueFrom(
        this.httpService.get(`${this.behaviorApiUrl}/profile/${catId}`).pipe(
          map((res) => res.data),
          catchError((error: AxiosError) => {
            console.warn(
              `Failed to fetch behavior profile for cat ${catId}: ${error.message}`,
            );
            return { traits: [], confidence: 0 } as any;
          }),
        ),
      ),
    ]);

    return {
      basicInfo: cat,
      personalityTraits: behaviorData.traits,
      medicalHistory: medicalData.data,
      specialNeeds: this.extractSpecialNeeds(medicalData.data),
    };
  }

  private async analyzeBehavioralCompatibility(
    traits: string[],
  ): Promise<BehaviorAnalysis> {
    return firstValueFrom(
      this.httpService
        .post<BehaviorAnalysis>(`${this.behaviorApiUrl}/analyze`, { traits })
        .pipe(
          retry(2),
          map((res) => res.data),
          catchError((error: AxiosError) => {
            console.warn(`Behavioral analysis failed: ${error.message}`);
            return { score: 0.5, confidence: 'low' } as any;
          }),
        ),
    ) as Promise<BehaviorAnalysis>;
  }

  private async evaluateAdopterRequirements(
    adopterProfile: AdopterProfile,
    enrichedProfile: EnrichedCatProfile,
  ): Promise<LivingConditionsResult> {
    return firstValueFrom(
      this.httpService
        .post<LivingConditionsResult>(
          `${this.aiServiceUrl}/evaluate-requirements`,
          {
            adopter: adopterProfile,
            cat: enrichedProfile,
          },
        )
        .pipe(
          map((res) => res.data),
          catchError((error: AxiosError) => {
            console.warn(`Requirements evaluation failed: ${error.message}`);
            return { score: 0.5, confidence: 'low' } as any;
          }),
        ),
    ) as Promise<LivingConditionsResult>;
  }

  private async logLowScoreMatch(
    catId: number,
    adopterId: string,
    data: Pick<LowScoreMatchData, 'score' | 'failedCriteria'>,
  ): Promise<void> {
    return firstValueFrom(
      this.httpService
        .post<void>(`${this.aiServiceUrl}/logs/low-scores`, {
          timestamp: new Date().toISOString(),
          catId,
          adopterId,
          data: {
            ...data,
            reviewRequired: true,
            timestamp: new Date().toISOString(),
          } as LowScoreMatchData,
        })
        .pipe(
          catchError((error: AxiosError) => {
            console.warn(`Failed to log low score match: ${error.message}`);
            return of(null);
          }),
        ),
    ).then(() => undefined);
  }

  private async notifyAdminForReview(
    catId: number,
    adopterId: string,
  ): Promise<void> {
    return firstValueFrom(
      this.httpService
        .post<void>(`${this.aiServiceUrl}/notifications/admin`, {
          type: 'LOW_MATCH_SCORE' as const,
          catId,
          adopterId,
          timestamp: new Date().toISOString(),
          details: {
            requiresImmediate: false,
          },
        } as AdminNotification)
        .pipe(
          catchError((error: AxiosError) => {
            console.warn(`Failed to notify admin: ${error.message}`);
            return of(null);
          }),
        ),
    ).then(() => undefined);
  }

  private extractSpecialNeeds(medicalHistory: MedicalRecord[]): string[] {
    const needs = new Set<string>();

    for (const record of medicalHistory) {
      if (record?.chronicCondition) {
        needs.add('Chronic medication');
      }
      if (record?.dietaryRestrictions?.length > 0) {
        needs.add('Special diet');
      }
      if (record?.mobilityIssues) {
        needs.add('Mobility assistance');
      }
    }

    return Array.from(needs);
  }

  private getFallbackMatchingScore(
    enrichedProfile: EnrichedCatProfile,
    adopterProfile: AdopterProfile,
  ): MatchingScore {
    const baseScore = adopterProfile.previousExperience ? 0.7 : 0.5;
    const spaceScore = adopterProfile.livingSpace > 50 ? 0.2 : 0.1;
    const needsModifier = enrichedProfile.specialNeeds.length * -0.1;

    return {
      score: Math.max(Math.min(baseScore + spaceScore + needsModifier, 1), 0),
      criteria: {
        experience: adopterProfile.previousExperience ? 0.8 : 0.4,
        space: spaceScore,
        specialNeeds: Math.max(
          1 - enrichedProfile.specialNeeds.length * 0.2,
          0,
        ),
      },
      personalityMatch: 0.6,
      requirementsMatch: 0.5,
    } as MatchingScore;
  }
}
