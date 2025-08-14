import {PropertyAvailabilityEntity} from '@/domain/entities/property/property-availability.entity';
import {IPropertyAvailabilityRepository} from '@/domain/repositories/property/property-availability.repository.interface';
import {PropertyAvailabilityPrismaMapper} from '@/infra/database/prisma/mapper/prisma-property-availability.mapper';
import {
  PrismaService,
  prismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaPropertyAvailabilityRepository
  implements IPropertyAvailabilityRepository
{
  private readonly propertyAvailabilityRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.propertyAvailabilityRelations = this.prismaService.getModelRelations(
      'propertyAvailability',
    );
  }

  private buildIncludes(
    includes?: typeof this.propertyAvailabilityRelations,
  ): Prisma.PropertyAvailabilityFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes(
      'propertyAvailability',
      includes,
    );
  }

  async create(
    availability: PropertyAvailabilityEntity,
  ): Promise<PropertyAvailabilityEntity> {
    const data = PropertyAvailabilityPrismaMapper.toPrisma(availability);
    const created = await this.prismaService.propertyAvailability.create({
      data,
    });
    return PropertyAvailabilityPrismaMapper.toDomain(created);
  }

  async findById(
    id: string,
    includes?: typeof this.propertyAvailabilityRelations,
  ): Promise<PropertyAvailabilityEntity | null> {
    const availability =
      await this.prismaService.propertyAvailability.findUnique({
        where: {id},
        include: this.buildIncludes(includes),
      });

    if (!availability) {
      return null;
    }

    return PropertyAvailabilityPrismaMapper.toDomain(availability);
  }

  async findByPropertyId(
    propertyId: string,
    includes?: typeof this.propertyAvailabilityRelations,
  ): Promise<PropertyAvailabilityEntity[]> {
    const availabilities =
      await this.prismaService.propertyAvailability.findMany({
        where: {
          propertyId,
        },
        orderBy: {startDate: 'asc'},
        include: this.buildIncludes(includes),
      });

    return availabilities.map(PropertyAvailabilityPrismaMapper.toDomain);
  }

  async findConflictingPeriods(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    excludeBookingId?: string,
  ): Promise<PropertyAvailabilityEntity[]> {
    const where: Prisma.PropertyAvailabilityWhereInput = {
      propertyId,
      OR: [
        {
          startDate: {
            lt: endDate,
          },
          endDate: {
            gt: startDate,
          },
        },
      ],
    };

    if (excludeBookingId) {
      where.bookingId = {
        not: excludeBookingId,
      };
    }

    const conflicting = await this.prismaService.propertyAvailability.findMany({
      where,
      orderBy: {startDate: 'asc'},
    });

    return conflicting.map(PropertyAvailabilityPrismaMapper.toDomain);
  }

  async findAvailablePeriodsInRange(
    propertyId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<PropertyAvailabilityEntity[]> {
    const available = await this.prismaService.propertyAvailability.findMany({
      where: {
        propertyId,
        isAvailable: true,
        startDate: {
          gte: startDate,
        },
        endDate: {
          lte: endDate,
        },
      },
      orderBy: {startDate: 'asc'},
    });

    return available.map(PropertyAvailabilityPrismaMapper.toDomain);
  }

  async createBookingAvailability(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    bookingId: string,
  ): Promise<PropertyAvailabilityEntity> {
    const availability = PropertyAvailabilityEntity.createForBooking(
      propertyId,
      startDate,
      endDate,
      bookingId,
    );

    return this.create(availability);
  }

  async removeBookingAvailability(bookingId: string): Promise<void> {
    await this.prismaService.propertyAvailability.deleteMany({
      where: {
        bookingId,
      },
    });
  }

  async blockPeriod(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    reason: string,
  ): Promise<PropertyAvailabilityEntity> {
    const availability = PropertyAvailabilityEntity.createBlocked(
      propertyId,
      startDate,
      endDate,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      reason as any, // Cast to enum type expected by createBlocked
    );

    return this.create(availability);
  }

  async unblockPeriod(id: string): Promise<void> {
    await this.prismaService.propertyAvailability.delete({
      where: {id},
    });
  }

  async update(
    id: string,
    data: Partial<PropertyAvailabilityEntity>,
  ): Promise<PropertyAvailabilityEntity> {
    const updateData = PropertyAvailabilityPrismaMapper.toPrisma(
      data as PropertyAvailabilityEntity,
    );
    const {id: _entityId, ...dataWithoutId} = updateData;

    const updated = await this.prismaService.propertyAvailability.update({
      where: {id},
      data: {
        ...dataWithoutId,
        updatedAt: new Date(),
      },
    });

    return PropertyAvailabilityPrismaMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prismaService.propertyAvailability.delete({
      where: {id},
    });
  }
}

export const propertyAvailabilityPrismaRepository =
  new PrismaPropertyAvailabilityRepository(prismaService);
