import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {
  IBookingFilter,
  IBookingRepository,
} from '@/domain/repositories/booking/booking-repository.interface';
import {bookingPrismaRepository} from '@/infra/repositories/booking/prisma-booking-repository';
import {
  firebaseStorageService,
  FirebaseStorageService,
} from '@/infra/services/storage/firebase-storage.service';

interface IListBookingsRequest {
  filters?: IBookingFilter;
  includes?: string[];
}

export class ListBookingsUseCase {
  constructor(
    private readonly bookingRepository: IBookingRepository,
    private readonly storage: FirebaseStorageService,
  ) {}

  async execute(request: IListBookingsRequest = {}): Promise<BookingEntity[]> {
    const bookings = await this.bookingRepository.findAll(
      request.filters,
      request.includes,
    );

    for (const booking of bookings) {
      if (!booking?.property?.images?.length) continue;

      for (const image of booking?.property?.images || []) {
        image.imageUrl = await this.storage.fileUrl(image.getStoratePath());
      }
    }
    return bookings;
  }
}

export const listBookingsUseCase = new ListBookingsUseCase(
  bookingPrismaRepository,
  firebaseStorageService,
);
