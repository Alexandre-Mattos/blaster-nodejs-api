import {
  type ISoftDeletableEntityProps,
  SoftDeletableEntity,
} from '../base/soft-deletable.entity';
import {PropertyEntity} from '../property/property.entity';
import {PersonEntity} from '../person/person.entity';
import {CompanyEntity} from '../company/company.entity';
import {BookingStatus, PaymentStatus} from './booking.enums';

export interface BookingProps {
  propertyId: string;
  guestPersonId: string;
  companyId: string;
  checkInDate: Date;
  checkOutDate: Date;
  checkInTime?: string;
  checkOutTime?: string;
  guests: number;
  totalAmount: number;
  cleaningFee?: number;
  securityDeposit?: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  specialRequests?: string;
  notes?: string;
  cancelledAt?: Date;
  cancelledReason?: string;
}

export class BookingEntity extends SoftDeletableEntity<BookingProps> {
  propertyId: string;
  guestPersonId: string;
  companyId: string;
  checkInDate: Date;
  checkOutDate: Date;
  checkInTime?: string;
  checkOutTime?: string;
  guests: number;
  totalAmount: number;
  cleaningFee?: number;
  securityDeposit?: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  specialRequests?: string;
  notes?: string;
  cancelledAt?: Date;
  cancelledReason?: string;

  // Relações
  property?: PropertyEntity;
  guest?: PersonEntity;
  company?: CompanyEntity;

  constructor(props: BookingProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.propertyId = props.propertyId;
    this.guestPersonId = props.guestPersonId;
    this.companyId = props.companyId;
    this.checkInDate = props.checkInDate;
    this.checkOutDate = props.checkOutDate;
    this.checkInTime = props.checkInTime;
    this.checkOutTime = props.checkOutTime;
    this.guests = props.guests;
    this.totalAmount = props.totalAmount;
    this.cleaningFee = props.cleaningFee;
    this.securityDeposit = props.securityDeposit;
    this.status = props.status;
    this.paymentStatus = props.paymentStatus;
    this.specialRequests = props.specialRequests;
    this.notes = props.notes;
    this.cancelledAt = props.cancelledAt;
    this.cancelledReason = props.cancelledReason;
  }

  public static create(props: BookingProps): BookingEntity {
    return new BookingEntity(props);
  }

  get numberOfNights(): number {
    const timeDiff = this.checkOutDate.getTime() - this.checkInDate.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  }

  get isActive(): boolean {
    return ![BookingStatus.CANCELLED, BookingStatus.COMPLETED].includes(
      this.status,
    );
  }

  get canBeCancelled(): boolean {
    return [BookingStatus.PENDING, BookingStatus.CONFIRMED].includes(
      this.status,
    );
  }

  get isInProgress(): boolean {
    const now = new Date();
    return (
      this.status === BookingStatus.CONFIRMED &&
      now >= this.checkInDate &&
      now <= this.checkOutDate
    );
  }

  cancel(reason?: string): void {
    if (!this.canBeCancelled) {
      throw new Error('Esta reserva não pode ser cancelada');
    }

    this.status = BookingStatus.CANCELLED;
    this.cancelledAt = new Date();
    this.cancelledReason = reason;
    this.updatedAt = new Date();
  }

  confirm(): void {
    if (this.status !== BookingStatus.PENDING) {
      throw new Error('Apenas reservas pendentes podem ser confirmadas');
    }

    this.status = BookingStatus.CONFIRMED;
    this.updatedAt = new Date();
  }

  checkIn(time?: string): void {
    if (this.status !== BookingStatus.CONFIRMED) {
      throw new Error('Apenas reservas confirmadas podem fazer check-in');
    }

    this.status = BookingStatus.IN_PROGRESS;
    this.checkInTime = time || new Date().toTimeString().slice(0, 5);
    this.updatedAt = new Date();
  }

  checkOut(time?: string): void {
    if (this.status !== BookingStatus.IN_PROGRESS) {
      throw new Error('Apenas reservas em andamento podem fazer check-out');
    }

    this.status = BookingStatus.COMPLETED;
    this.checkOutTime = time || new Date().toTimeString().slice(0, 5);
    this.updatedAt = new Date();
  }
}
