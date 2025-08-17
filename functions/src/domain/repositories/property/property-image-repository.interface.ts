import {PropertyImageEntity} from '@/domain/entities/property/property-image.entity';

export interface IPropertyImageRepository {
  create(propertyImage: PropertyImageEntity): Promise<PropertyImageEntity>;
  findById(id: string): Promise<PropertyImageEntity | null>;
  findByPropertyId(propertyId: string): Promise<PropertyImageEntity[]>;
  findMainByPropertyId(propertyId: string): Promise<PropertyImageEntity | null>;
  update(
    id: string,
    propertyImage: PropertyImageEntity,
  ): Promise<PropertyImageEntity>;
  delete(id: string): Promise<void>;
  setMainImage(propertyId: string, imageId: string): Promise<void>;
  reorderImages(
    propertyId: string,
    imageOrders: Array<{id: string; order: number}>,
  ): Promise<void>;
}
