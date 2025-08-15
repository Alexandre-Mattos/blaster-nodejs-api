import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {
  BookingStatus,
  PaymentStatus,
} from '@/domain/entities/booking/booking.enums';
import {Booking, Person, Property} from '@prisma/client';
import {PersonPrismaMapper} from './prisma-person.mapper';
import {PropertyPrismaMapper} from './prisma-property.mapper';

export class BookingPrismaMapper {
  static toDomain(
    prismaBooking: Booking & {
      guest?: Person;
      property?: Property;
    },
  ): BookingEntity {
    const bookEntity = new BookingEntity(
      {
        propertyId: prismaBooking.propertyId,
        guestPersonId: prismaBooking.guestPersonId,
        companyId: prismaBooking.companyId,
        checkInDate: prismaBooking.checkInDate,
        checkOutDate: prismaBooking.checkOutDate,
        checkInTime: prismaBooking.checkInTime || undefined,
        checkOutTime: prismaBooking.checkOutTime || undefined,
        guests: prismaBooking.guests,
        totalAmount: prismaBooking.totalAmount,
        cleaningFee: prismaBooking.cleaningFee || undefined,
        securityDeposit: prismaBooking.securityDeposit || undefined,
        status: prismaBooking.status as BookingStatus,
        paymentStatus: prismaBooking.paymentStatus as PaymentStatus,
        specialRequests: prismaBooking.specialRequests || undefined,
        notes: prismaBooking.notes || undefined,
        cancelledAt: prismaBooking.cancelledAt || undefined,
        cancelledReason: prismaBooking.cancelledReason || undefined,
      },
      {
        id: prismaBooking.id,
        createdAt: prismaBooking.createdAt,
        updatedAt: prismaBooking.updatedAt,
        deletedAt: prismaBooking.deletedAt || null,
      },
    );

    if (prismaBooking.guest) {
      bookEntity.guest = PersonPrismaMapper.toDomain(prismaBooking.guest);
    }

    if (prismaBooking.property) {
      bookEntity.property = PropertyPrismaMapper.toDomain(
        prismaBooking.property,
      );
    }

    return bookEntity;
  }

  static toPrisma(
    bookingEntity: BookingEntity,
  ): Omit<Booking, 'id' | 'createdAt'> {
    return {
      propertyId: bookingEntity.propertyId,
      guestPersonId: bookingEntity.guestPersonId,
      companyId: bookingEntity.companyId,
      checkInDate: bookingEntity.checkInDate,
      checkOutDate: bookingEntity.checkOutDate,
      checkInTime: bookingEntity.checkInTime ?? null,
      checkOutTime: bookingEntity.checkOutTime ?? null,
      guests: bookingEntity.guests,
      totalAmount: bookingEntity.totalAmount,
      cleaningFee: bookingEntity.cleaningFee ?? null,
      securityDeposit: bookingEntity.securityDeposit ?? null,
      status: bookingEntity.status,
      paymentStatus: bookingEntity.paymentStatus,
      specialRequests: bookingEntity.specialRequests ?? null,
      notes: bookingEntity.notes ?? null,
      cancelledAt: bookingEntity.cancelledAt ?? null,
      cancelledReason: bookingEntity.cancelledReason ?? null,
      updatedAt: bookingEntity.updatedAt,
      deletedAt: bookingEntity.deletedAt,
    };
  }
}
