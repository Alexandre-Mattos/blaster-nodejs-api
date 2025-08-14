import {
  PropertyAvailabilityReason,
  PropertyAvailabilityStatus,
} from './property-availability.enum';
import {PropertyEntity} from './property.entity';
import {BookingEntity} from '../booking/booking.entity';
import {BaseEntity, IBaseEntityProps} from '../base/base.entity';

export interface PropertyAvailabilityProps {
  propertyId: string;
  startDate: Date;
  endDate: Date;
  status: PropertyAvailabilityStatus;
  reason?: PropertyAvailabilityReason;
  price?: number;
  bookingId?: string;
}

export class PropertyAvailabilityEntity extends BaseEntity<PropertyAvailabilityProps> {
  propertyId: string;
  startDate: Date;
  endDate: Date;
  status: PropertyAvailabilityStatus;
  reason?: PropertyAvailabilityReason;
  price?: number;
  bookingId?: string;

  property?: PropertyEntity;
  booking?: BookingEntity;

  constructor(properties: PropertyAvailabilityProps, base?: IBaseEntityProps) {
    super(properties, base);

    this.propertyId = properties.propertyId;
    this.startDate = properties.startDate;
    this.endDate = properties.endDate;
    this.status = properties.status;
    this.reason = properties.reason;
    this.price = properties.price;
    this.bookingId = properties.bookingId;
  }

  public overlapsWith(startDate: Date, endDate: Date): boolean {
    return this.startDate <= endDate && this.endDate >= startDate;
  }

  public containsDate(date: Date): boolean {
    return date >= this.startDate && date <= this.endDate;
  }

  public isAvailableForBooking(): boolean {
    return (
      this.status === PropertyAvailabilityStatus.AVAILABLE && !this.bookingId
    );
  }

  public isBlockedByBooking(): boolean {
    return (
      this.status === PropertyAvailabilityStatus.BOOKED && !!this.bookingId
    );
  }

  public getDurationInDays(): number {
    const diffTime = Math.abs(
      this.endDate.getTime() - this.startDate.getTime(),
    );
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  public isMaintenancePeriod(): boolean {
    return this.reason === PropertyAvailabilityReason.MAINTENANCE;
  }

  public isCleaningPeriod(): boolean {
    return this.reason === PropertyAvailabilityReason.CLEANING;
  }

  public static createForBooking(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    bookingId: string,
    price?: number,
  ): PropertyAvailabilityEntity {
    return new PropertyAvailabilityEntity({
      propertyId,
      startDate,
      endDate,
      status: PropertyAvailabilityStatus.BOOKED,
      reason: PropertyAvailabilityReason.BOOKING,
      price,
      bookingId,
    });
  }

  public static createBlocked(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    reason: PropertyAvailabilityReason,
    price?: number,
  ): PropertyAvailabilityEntity {
    return new PropertyAvailabilityEntity({
      propertyId,
      startDate,
      endDate,
      status: PropertyAvailabilityStatus.BLOCKED,
      reason,
      price,
    });
  }

  public static createAvailable(
    propertyId: string,
    startDate: Date,
    endDate: Date,
    price?: number,
  ): PropertyAvailabilityEntity {
    return new PropertyAvailabilityEntity({
      propertyId,
      startDate,
      endDate,
      status: PropertyAvailabilityStatus.AVAILABLE,
      price,
    });
  }
}
