import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {
  IBookingFilter,
  IBookingRepository,
} from '@/domain/repositories/booking/booking-repository.interface';
import {BookingPrismaMapper} from '@/infra/database/prisma/mapper/prisma-booking.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaBookingRepository implements IBookingRepository {
  private readonly bookingRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.bookingRelations = this.prismaService.getModelRelations('booking');
  }

  private buildFilter(filters: IBookingFilter): Prisma.BookingWhereInput {
    const prismaFilters: Prisma.BookingWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.propertyId) {
      prismaFilters.propertyId = filters.propertyId;
    }

    if (filters.guestPersonId) {
      prismaFilters.guestPersonId = filters.guestPersonId;
    }

    if (filters.companyId) {
      prismaFilters.companyId = filters.companyId;
    }

    if (filters.status) {
      prismaFilters.status = filters.status;
    }

    if (filters.paymentStatus) {
      prismaFilters.paymentStatus = filters.paymentStatus;
    }

    if (filters.checkInDateFrom || filters.checkInDateTo) {
      prismaFilters.checkInDate = {};
      if (filters.checkInDateFrom) {
        prismaFilters.checkInDate.gte = filters.checkInDateFrom;
      }
      if (filters.checkInDateTo) {
        prismaFilters.checkInDate.lte = filters.checkInDateTo;
      }
    }

    if (filters.checkOutDateFrom || filters.checkOutDateTo) {
      prismaFilters.checkOutDate = {};
      if (filters.checkOutDateFrom) {
        prismaFilters.checkOutDate.gte = filters.checkOutDateFrom;
      }
      if (filters.checkOutDateTo) {
        prismaFilters.checkOutDate.lte = filters.checkOutDateTo;
      }
    }

    prismaFilters.deletedAt = null;

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.bookingRelations,
  ): Prisma.BookingFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('booking', includes);
  }

  async findById(
    id: string,
    includes?: string[],
  ): Promise<BookingEntity | null> {
    const booking = await this.prismaService.booking.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!booking) return null;

    return BookingPrismaMapper.toDomain(booking);
  }

  async findAll(
    filters?: IBookingFilter,
    includes?: string[],
  ): Promise<BookingEntity[]> {
    const prismaArgs: Prisma.BookingFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    } else {
      prismaArgs.where = {deletedAt: null};
    }

    const bookings = await this.prismaService.booking.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return bookings.map(booking => BookingPrismaMapper.toDomain(booking));
  }

  async create(booking: BookingEntity): Promise<boolean> {
    const createdBooking = await this.prismaService.booking.create({
      data: {
        id: booking.id,
        ...BookingPrismaMapper.toPrisma(booking),
      },
    });

    return !!createdBooking;
  }

  async update(id: string, booking: BookingEntity): Promise<boolean> {
    const updateProps = BookingPrismaMapper.toPrisma(booking);

    const updatedBooking = await this.prismaService.booking.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedBooking;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.booking.update({
        where: {id},
        data: {
          deletedAt: new Date(),
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async restore(id: string): Promise<boolean> {
    try {
      await this.prismaService.booking.update({
        where: {id},
        data: {
          deletedAt: null,
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async findConflictingBookings(
    propertyId: string,
    checkInDate: Date,
    checkOutDate: Date,
    excludeBookingId?: string,
  ): Promise<BookingEntity[]> {
    const bookings = await this.prismaService.booking.findMany({
      where: {
        propertyId,
        deletedAt: null,
        ...(excludeBookingId && {id: {not: excludeBookingId}}),
        OR: [
          {
            checkInDate: {
              lte: checkOutDate,
            },
            checkOutDate: {
              gte: checkInDate,
            },
          },
        ],
      },
    });

    return bookings.map(booking => BookingPrismaMapper.toDomain(booking));
  }
}

export const bookingPrismaRepository = new PrismaBookingRepository(
  prismaService,
);
