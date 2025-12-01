import {Request, Response} from 'express';
import {
  GetBookingUseCase,
  getBookingUseCase,
} from '@/domain/use-cases/booking/get-booking.use-case';

export class GetBookingController {
  constructor(private getBookingUseCase: GetBookingUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const includes = request.query.includes
      ? String(request.query.includes).split(',')
      : undefined;

    const booking = await this.getBookingUseCase.execute({id, includes});

    return response.status(200).json({
      data: booking,
    });
  }
}

export const getBookingController = new GetBookingController(getBookingUseCase);
