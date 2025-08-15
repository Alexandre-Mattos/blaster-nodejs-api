import {Request, Response} from 'express';
import {
  createBookingUseCase,
  CreateBookingUseCase,
} from '@/domain/use-cases/booking/create-booking.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {CreateBookingDTO} from '@/dtos/booking.dto';

export class CreateBookingController {
  constructor(private createBookingUseCase: CreateBookingUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(CreateBookingDTO, request.body);

    const booking = await this.createBookingUseCase.execute(data);

    return response.status(201).json({
      message: 'Reserva criada com sucesso',
      data: {
        id: booking.id,
        propertyId: booking.propertyId,
        guestPersonId: booking.guestPersonId,
        companyId: booking.companyId,
        checkInDate: booking.checkInDate,
        checkOutDate: booking.checkOutDate,
        guests: booking.guests,
        totalAmount: booking.totalAmount,
        status: booking.status,
        paymentStatus: booking.paymentStatus,
        numberOfNights: booking.numberOfNights,
        createdAt: booking.createdAt,
      },
    });
  }
}

export const createBookingController = new CreateBookingController(
  createBookingUseCase,
);
