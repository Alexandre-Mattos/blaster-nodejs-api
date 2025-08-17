import {
  type ISoftDeletableEntityProps,
  SoftDeletableEntity,
} from '../base/soft-deletable.entity';
import {CompanyEntity} from '../company/company.entity';
import {PropertyImageEntity} from './property-image.entity';
import {PropertyType, RentalType} from './property.enums';

export interface PropertyProps {
  name: string;
  description?: string;
  propertyType: PropertyType;
  rentalType: RentalType;
  companyId: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  area?: number;
  dailyRate?: number;
  monthlyRate?: number;
  cleaningFee?: number;
  securityDeposit?: number;
  isActive: boolean;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  latitude?: number;
  longitude?: number;
  company?: CompanyEntity;
  amenities?: string[];
  images?: PropertyImageEntity[];
}

export class PropertyEntity extends SoftDeletableEntity<PropertyProps> {
  name: string;
  description?: string;
  propertyType: PropertyType;
  rentalType: RentalType;
  companyId: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  area?: number;
  dailyRate?: number;
  monthlyRate?: number;
  cleaningFee?: number;
  securityDeposit?: number;
  isActive: boolean;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  latitude?: number;
  longitude?: number;

  company?: CompanyEntity;
  amenities?: string[];
  images?: PropertyImageEntity[];

  constructor(props: PropertyProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.name = props.name;
    this.description = props.description;
    this.propertyType = props.propertyType;
    this.rentalType = props.rentalType;
    this.companyId = props.companyId;
    this.maxGuests = props.maxGuests;
    this.bedrooms = props.bedrooms;
    this.bathrooms = props.bathrooms;
    this.area = props.area;
    this.dailyRate = props.dailyRate;
    this.monthlyRate = props.monthlyRate;
    this.cleaningFee = props.cleaningFee;
    this.securityDeposit = props.securityDeposit;
    this.isActive = props.isActive;
    this.street = props.street;
    this.number = props.number;
    this.complement = props.complement;
    this.neighborhood = props.neighborhood;
    this.city = props.city;
    this.state = props.state;
    this.country = props.country;
    this.zipCode = props.zipCode;
    this.latitude = props.latitude;
    this.longitude = props.longitude;

    this.company = props.company;
    this.amenities = props.amenities;
    this.images = props.images;
  }

  get fullAddress(): string {
    const parts = [
      `${this.street}, ${this.number}`,
      this.complement,
      this.neighborhood,
      this.city,
      this.state,
      this.country,
    ].filter(Boolean);

    return parts.join(', ');
  }

  getRateForType(type: 'daily' | 'monthly'): number | undefined {
    return type === 'daily' ? this.dailyRate : this.monthlyRate;
  }

  canAcceptGuests(guestCount: number): boolean {
    return guestCount <= this.maxGuests;
  }
}
