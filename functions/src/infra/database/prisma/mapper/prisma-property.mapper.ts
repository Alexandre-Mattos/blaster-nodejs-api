import {PropertyEntity} from '@/domain/entities/property/property.entity';
import {
  PropertyType,
  RentalType,
} from '@/domain/entities/property/property.enums';
import {PropertyImagePrismaMapper} from './prisma-property-image.mapper';
import {Property, PropertyImage} from '@prisma/client';

export class PropertyPrismaMapper {
  static toDomain(
    prismaProperty: Property & {images?: PropertyImage[]},
  ): PropertyEntity {
    const mappedImages = prismaProperty.images
      ? prismaProperty.images
          .map(img => PropertyImagePrismaMapper.toDomain(img))
          .sort((a, b) => a.order - b.order)
      : undefined;

    return new PropertyEntity(
      {
        name: prismaProperty.name,
        description: prismaProperty.description || undefined,
        propertyType: prismaProperty.propertyType as PropertyType,
        rentalType: prismaProperty.rentalType as RentalType,
        companyId: prismaProperty.companyId,
        maxGuests: prismaProperty.maxGuests,
        bedrooms: prismaProperty.bedrooms,
        bathrooms: prismaProperty.bathrooms,
        area: prismaProperty.area || undefined,
        dailyRate: prismaProperty.dailyRate || undefined,
        monthlyRate: prismaProperty.monthlyRate || undefined,
        cleaningFee: prismaProperty.cleaningFee || undefined,
        securityDeposit: prismaProperty.securityDeposit || undefined,
        isActive: prismaProperty.isActive,
        street: prismaProperty.street,
        number: prismaProperty.number,
        complement: prismaProperty.complement || undefined,
        neighborhood: prismaProperty.neighborhood,
        city: prismaProperty.city,
        state: prismaProperty.state,
        country: prismaProperty.country,
        zipCode: prismaProperty.zipCode,
        latitude: prismaProperty.latitude || undefined,
        longitude: prismaProperty.longitude || undefined,
        images: mappedImages,
      },
      {
        id: prismaProperty.id,
        createdAt: prismaProperty.createdAt,
        updatedAt: prismaProperty.updatedAt,
        deletedAt: prismaProperty.deletedAt || null,
      },
    );
  }

  static toPrisma(
    propertyEntity: PropertyEntity,
  ): Omit<Property, 'id' | 'createdAt'> {
    return {
      name: propertyEntity.name,
      description: propertyEntity.description ?? null,
      propertyType: propertyEntity.propertyType,
      rentalType: propertyEntity.rentalType,
      companyId: propertyEntity.companyId,
      maxGuests: propertyEntity.maxGuests,
      bedrooms: propertyEntity.bedrooms,
      bathrooms: propertyEntity.bathrooms,
      area: propertyEntity.area ?? null,
      dailyRate: propertyEntity.dailyRate ?? null,
      monthlyRate: propertyEntity.monthlyRate ?? null,
      cleaningFee: propertyEntity.cleaningFee ?? null,
      securityDeposit: propertyEntity.securityDeposit ?? null,
      isActive: propertyEntity.isActive,
      street: propertyEntity.street,
      number: propertyEntity.number,
      complement: propertyEntity.complement ?? null,
      neighborhood: propertyEntity.neighborhood,
      city: propertyEntity.city,
      state: propertyEntity.state,
      country: propertyEntity.country,
      zipCode: propertyEntity.zipCode,
      latitude: propertyEntity.latitude ?? null,
      longitude: propertyEntity.longitude ?? null,
      updatedAt: propertyEntity.updatedAt,
      deletedAt: propertyEntity.deletedAt,
    };
  }
}
