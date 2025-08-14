import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {IBookingRepository} from '@/domain/repositories/booking/booking-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {UpdateBookingInput} from '@/dtos/booking.dto';
import {bookingPrismaRepository} from '@/infra/repositories/booking/prisma-booking-repository';

export class UpdateBookingUseCase {
  constructor(private bookingRepository: IBookingRepository) {}

  async execute(id: string, data: UpdateBookingInput): Promise<BookingEntity> {
    const booking = await this.bookingRepository.findById(id);

    if (!booking) {
      throw new ValidationError('Reserva não encontrada');
    }

    if (!booking.canBeCancelled && (data.checkInDate || data.checkOutDate)) {
      throw new ValidationError('Reserva não pode ter datas alteradas');
    }

    const checkInDate = data.checkInDate ?? booking.checkInDate;
    const checkOutDate = data.checkOutDate ?? booking.checkOutDate;

    if (checkOutDate <= checkInDate) {
      throw new ValidationError(
        'Data de saída deve ser posterior à data de entrada',
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    booking.update(data as any);

    await this.bookingRepository.update(id, booking);

    return booking;
  }
}

export const updateBookingUseCase = new UpdateBookingUseCase(
  bookingPrismaRepository,
);
