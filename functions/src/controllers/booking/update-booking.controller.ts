import {Request, Response} from 'express';
import {
  UpdateBookingUseCase,
  updateBookingUseCase,
} from '@/domain/use-cases/booking/update-booking.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {UpdateBookingDTO} from '@/dtos/booking.dto';

export class UpdateBookingController {
  constructor(private updateBookingUseCase: UpdateBookingUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = validateDTO(UpdateBookingDTO as any, request.body);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const booking = await this.updateBookingUseCase.execute(id, data as any);

    return response.status(200).json({
      message: 'Reserva atualizada com sucesso',
      data: booking,
    });
  }
}

export const updateBookingController = new UpdateBookingController(
  updateBookingUseCase,
);
