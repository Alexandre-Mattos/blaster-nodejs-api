import {Request, Response} from 'express';
import {
  checkPropertyAvailabilityUseCase,
  CheckPropertyAvailabilityUseCase,
} from '@/domain/use-cases/property/check-property-availability.use-case';
import {checkAvailabilitySchema} from '@/infra/dtos/property/check-availability.dto';
import {validateDTO} from '@/utils/validate.dto';

export class CheckAvailabilityController {
  constructor(
    private checkAvailabilityUseCase: CheckPropertyAvailabilityUseCase,
  ) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(checkAvailabilitySchema, request.query);
    const {id: propertyId} = request.params;

    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);

    const result = await this.checkAvailabilityUseCase.execute({
      propertyId,
      startDate,
      endDate,
      excludeBookingId: data.excludeBookingId,
    });

    return response.status(200).json({
      available: result.isAvailable,
      totalDays: result.totalDays,
      conflicts: result.conflictingPeriods.map(period => ({
        id: period.id,
        startDate: period.startDate,
        endDate: period.endDate,
        reason: period.reason,
        isBooking: !!period.bookingId,
        bookingId: period.bookingId,
      })),
      suggestedAlternatives: result.suggestedAlternatives,
      message: result.isAvailable
        ? 'Propriedade disponível para o período solicitado'
        : `Propriedade indisponível. ${result.conflictingPeriods.length} conflito(s) encontrado(s)`,
    });
  }
}

export const checkAvailabilityController = new CheckAvailabilityController(
  checkPropertyAvailabilityUseCase,
);
