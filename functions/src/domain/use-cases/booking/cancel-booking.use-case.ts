import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {IBookingRepository} from '@/domain/repositories/booking/booking-repository.interface';
import {IPropertyAvailabilityRepository} from '@/domain/repositories/property/property-availability.repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {bookingPrismaRepository} from '@/infra/repositories/booking/prisma-booking-repository';
import {propertyAvailabilityPrismaRepository} from '@/infra/repositories/property/prisma-property-availability-repository';

export class CancelBookingUseCase {
  constructor(
    private bookingRepository: IBookingRepository,
    private propertyAvailabilityRepository: IPropertyAvailabilityRepository,
  ) {}

  async execute(id: string, reason?: string): Promise<BookingEntity> {
    const booking = await this.bookingRepository.findById(id);

    if (!booking) {
      throw new ValidationError('Reserva não encontrada');
    }

    booking.cancel(reason);

    await this.bookingRepository.update(id, booking);

    await this.propertyAvailabilityRepository.removeBookingAvailability(
      booking.id,
    );

    return booking;
  }
}

export const cancelBookingUseCase = new CancelBookingUseCase(
  bookingPrismaRepository,
  propertyAvailabilityPrismaRepository,
);
