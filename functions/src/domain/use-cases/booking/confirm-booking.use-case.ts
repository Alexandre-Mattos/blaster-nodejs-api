import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {IBookingRepository} from '@/domain/repositories/booking/booking-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {bookingPrismaRepository} from '@/infra/repositories/booking/prisma-booking-repository';

export class ConfirmBookingUseCase {
  constructor(private bookingRepository: IBookingRepository) {}

  async execute(id: string): Promise<BookingEntity> {
    const booking = await this.bookingRepository.findById(id);

    if (!booking) {
      throw new ValidationError('Reserva não encontrada');
    }

    booking.confirm();

    await this.bookingRepository.update(id, booking);

    return booking;
  }
}

export const confirmBookingUseCase = new ConfirmBookingUseCase(
  bookingPrismaRepository,
);
