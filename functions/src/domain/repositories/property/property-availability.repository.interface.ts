import {PropertyAvailabilityEntity} from '@/domain/entities/property/property-availability.entity';

export interface IPropertyAvailabilityRepository {
  create(
    availability: PropertyAvailabilityEntity,
  ): Promise<PropertyAvailabilityEntity>;
  findById(id: string): Promise<PropertyAvailabilityEntity | null>;
  findByPropertyId(propertyId: string): Promise<PropertyAvailabilityEntity[]>;
  findConflictingPeriods(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    excludeBookingId?: string,
  ): Promise<PropertyAvailabilityEntity[]>;
  findAvailablePeriodsInRange(
    propertyId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<PropertyAvailabilityEntity[]>;
  createBookingAvailability(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    bookingId: string,
  ): Promise<PropertyAvailabilityEntity>;
  removeBookingAvailability(bookingId: string): Promise<void>;
  blockPeriod(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    reason: string,
  ): Promise<PropertyAvailabilityEntity>;
  unblockPeriod(id: string): Promise<void>;
  update(
    id: string,
    data: Partial<PropertyAvailabilityEntity>,
  ): Promise<PropertyAvailabilityEntity>;
  delete(id: string): Promise<void>;
}
