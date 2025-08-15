import {PropertyAvailabilityEntity} from '@/domain/entities/property/property-availability.entity';
import {IPropertyAvailabilityRepository} from '@/domain/repositories/property/property-availability.repository.interface';
import {ValidationError} from '@/infra/base/errors';
import {propertyAvailabilityPrismaRepository} from '@/infra/repositories/property/prisma-property-availability-repository';

export interface CheckAvailabilityRequest {
  propertyId: string;
  startDate: Date;
  endDate: Date;
  excludeBookingId?: string;
}

export interface CheckAvailabilityResponse {
  isAvailable: boolean;
  conflictingPeriods: PropertyAvailabilityEntity[];
  totalDays: number;
  suggestedAlternatives?: Date[];
}

export class CheckPropertyAvailabilityUseCase {
  constructor(
    private propertyAvailabilityRepository: IPropertyAvailabilityRepository,
  ) {}

  async execute(
    request: CheckAvailabilityRequest,
  ): Promise<CheckAvailabilityResponse> {
    const {propertyId, startDate, endDate, excludeBookingId} = request;

    if (endDate <= startDate) {
      throw new ValidationError(
        'Data de fim deve ser posterior à data de início',
      );
    }

    const conflictingPeriods =
      await this.propertyAvailabilityRepository.findConflictingPeriods(
        propertyId,
        startDate,
        endDate,
        excludeBookingId,
      );

    const unavailablePeriods = conflictingPeriods.filter(
      period => !period.isAvailableForBooking(),
    );

    const totalDays = this.calculateDays(startDate, endDate);

    return {
      isAvailable: unavailablePeriods.length === 0,
      conflictingPeriods: unavailablePeriods,
      totalDays,
      suggestedAlternatives:
        unavailablePeriods.length > 0
          ? await this.findAlternativeDates(propertyId, totalDays, startDate)
          : undefined,
    };
  }

  private calculateDays(startDate: Date, endDate: Date): number {
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  private async findAlternativeDates(
    propertyId: string,
    daysNeeded: number,
    preferredStartDate: Date,
  ): Promise<Date[]> {
    const alternatives: Date[] = [];
    const searchStart = new Date(preferredStartDate);
    const maxSearch = 30;

    for (let i = 1; i <= maxSearch; i++) {
      const testStart = new Date(searchStart);
      testStart.setDate(testStart.getDate() + i);

      const testEnd = new Date(testStart);
      testEnd.setDate(testEnd.getDate() + daysNeeded);

      const availability = await this.execute({
        propertyId,
        startDate: testStart,
        endDate: testEnd,
      });

      if (availability.isAvailable) {
        alternatives.push(testStart);
        if (alternatives.length >= 3) break;
      }
    }

    return alternatives;
  }
}

export const checkPropertyAvailabilityUseCase =
  new CheckPropertyAvailabilityUseCase(propertyAvailabilityPrismaRepository);
