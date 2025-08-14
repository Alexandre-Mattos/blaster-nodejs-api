import {PropertyAvailabilityEntity} from '@/domain/entities/property/property-availability.entity';
import {PropertyAvailability} from '@prisma/client';
import {
  PropertyAvailabilityReason,
  PropertyAvailabilityStatus,
} from '@/domain/entities/property/property-availability.enum';

export class PropertyAvailabilityPrismaMapper {
  public static toDomain(
    prisma: PropertyAvailability,
  ): PropertyAvailabilityEntity {
    const status = prisma.isAvailable
      ? PropertyAvailabilityStatus.AVAILABLE
      : prisma.bookingId
        ? PropertyAvailabilityStatus.BOOKED
        : PropertyAvailabilityStatus.BLOCKED;

    return new PropertyAvailabilityEntity(
      {
        propertyId: prisma.propertyId,
        startDate: prisma.startDate,
        endDate: prisma.endDate,
        status,
        reason: prisma.reason as PropertyAvailabilityReason,
        price: prisma.price || undefined,
        bookingId: prisma.bookingId || undefined,
      },
      {
        id: prisma.id,
        createdAt: prisma.createdAt,
        updatedAt: prisma.updatedAt,
      },
    );
  }

  public static toPrisma(
    entity: PropertyAvailabilityEntity,
  ): Omit<PropertyAvailability, 'createdAt' | 'updatedAt'> {
    const isAvailable = entity.status === PropertyAvailabilityStatus.AVAILABLE;

    return {
      id: entity.id,
      propertyId: entity.propertyId,
      startDate: entity.startDate,
      endDate: entity.endDate,
      isAvailable,
      reason: entity.reason || null,
      price: entity.price || null,
      bookingId: entity.bookingId || null,
    };
  }
}
