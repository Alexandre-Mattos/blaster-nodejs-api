import {Request, Response} from 'express';
import {
  listBookingsUseCase,
  ListBookingsUseCase,
} from '@/domain/use-cases/booking/list-bookings.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {BookingFilterDTO} from '@/dtos/booking.dto';

export class ListBookingsController {
  constructor(private listBookingsUseCase: ListBookingsUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const filters = validateDTO(BookingFilterDTO, request.query);
    const includes = request.query.includes
      ? String(request.query.includes).split(',')
      : undefined;

    const bookings = await this.listBookingsUseCase.execute({
      filters,
      includes,
    });

    return response.status(200).json({
      data: bookings,
      count: bookings.length,
    });
  }
}

export const listBookingsController = new ListBookingsController(
  listBookingsUseCase,
);
