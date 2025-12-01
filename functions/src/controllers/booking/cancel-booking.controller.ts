import {Request, Response} from 'express';
import {
  cancelBookingUseCase,
  CancelBookingUseCase,
} from '@/domain/use-cases/booking/cancel-booking.use-case';

export class CancelBookingController {
  constructor(private cancelBookingUseCase: CancelBookingUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const {reason} = request.body;

    await this.cancelBookingUseCase.execute(id, reason);

    return response.status(200).json({
      message: 'Reserva cancelada com sucesso',
    });
  }
}

export const cancelBookingController = new CancelBookingController(
  cancelBookingUseCase,
);
