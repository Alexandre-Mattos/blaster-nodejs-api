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
    const data = validateDTO(UpdateBookingDTO, request.body);

    const booking = await this.updateBookingUseCase.execute(id, data);

    return response.status(200).json({
      message: 'Reserva atualizada com sucesso',
      data: booking,
    });
  }
}

export const updateBookingController = new UpdateBookingController(
  updateBookingUseCase,
);
