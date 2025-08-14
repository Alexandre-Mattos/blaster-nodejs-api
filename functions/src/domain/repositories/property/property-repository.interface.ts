import {PropertyEntity} from '@/domain/entities/property/property.entity';
import {
  PropertyType,
  RentalType,
} from '@/domain/entities/property/property.enums';

export interface IPropertyFilter {
  id?: string | string[];
  companyId?: string;
  name?: string;
  propertyType?: PropertyType;
  rentalType?: RentalType;
  city?: string;
  state?: string;
  minPrice?: number;
  maxPrice?: number;
  minGuests?: number;
  maxGuests?: number;
  isActive?: boolean;
}

export interface IPropertyRepository {
  findById: (id: string, includes?: string[]) => Promise<PropertyEntity | null>;
  findAll: (
    filters?: IPropertyFilter,
    includes?: string[],
  ) => Promise<PropertyEntity[]>;
  create: (property: PropertyEntity) => Promise<boolean>;
  update: (id: string, property: PropertyEntity) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
  restore: (id: string) => Promise<boolean>;
}
