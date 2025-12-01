import {Request, Response} from 'express';
import {
  ConfirmBookingUseCase,
  confirmBookingUseCase,
} from '@/domain/use-cases/booking/confirm-booking.use-case';

export class ConfirmBookingController {
  constructor(private confirmBookingUseCase: ConfirmBookingUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    await this.confirmBookingUseCase.execute(id);

    return response.status(200).json({
      message: 'Reserva confirmada com sucesso',
    });
  }
}

export const confirmBookingController = new ConfirmBookingController(
  confirmBookingUseCase,
);
