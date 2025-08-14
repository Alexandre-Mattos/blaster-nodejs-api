import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {
  BookingStatus,
  PaymentStatus,
} from '@/domain/entities/booking/booking.enums';

export interface IBookingFilter {
  id?: string | string[];
  propertyId?: string;
  guestPersonId?: string;
  companyId?: string;
  status?: BookingStatus;
  paymentStatus?: PaymentStatus;
  checkInDateFrom?: Date;
  checkInDateTo?: Date;
  checkOutDateFrom?: Date;
  checkOutDateTo?: Date;
}

export interface IBookingRepository {
  findById: (id: string, includes?: string[]) => Promise<BookingEntity | null>;
  findAll: (
    filters?: IBookingFilter,
    includes?: string[],
  ) => Promise<BookingEntity[]>;
  create: (booking: BookingEntity) => Promise<boolean>;
  update: (id: string, booking: BookingEntity) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
  restore: (id: string) => Promise<boolean>;
  findConflictingBookings: (
    propertyId: string,
    checkInDate: Date,
    checkOutDate: Date,
    excludeBookingId?: string,
  ) => Promise<BookingEntity[]>;
}
