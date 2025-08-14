import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {
  IBookingFilter,
  IBookingRepository,
} from '@/domain/repositories/booking/booking-repository.interface';
import {bookingPrismaRepository} from '@/infra/repositories/booking/prisma-booking-repository';

interface IListBookingsRequest {
  filters?: IBookingFilter;
  includes?: string[];
}

export class ListBookingsUseCase {
  constructor(private bookingRepository: IBookingRepository) {}

  async execute(request: IListBookingsRequest = {}): Promise<BookingEntity[]> {
    return this.bookingRepository.findAll(request.filters, request.includes);
  }
}

export const listBookingsUseCase = new ListBookingsUseCase(
  bookingPrismaRepository,
);
