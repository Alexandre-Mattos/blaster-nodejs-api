import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {IBookingRepository} from '@/domain/repositories/booking/booking-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {bookingPrismaRepository} from '@/infra/repositories/booking/prisma-booking-repository';

interface IGetBookingRequest {
  id: string;
  includes?: string[];
}

export class GetBookingUseCase {
  constructor(private bookingRepository: IBookingRepository) {}

  async execute(request: IGetBookingRequest): Promise<BookingEntity> {
    const booking = await this.bookingRepository.findById(
      request.id,
      request.includes,
    );

    if (!booking) {
      throw new ValidationError('Reserva não encontrada');
    }

    return booking;
  }
}

export const getBookingUseCase = new GetBookingUseCase(bookingPrismaRepository);
