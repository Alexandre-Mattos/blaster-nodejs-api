import {PropertyImageEntity} from '@/domain/entities/property/property-image.entity';
import {PropertyImage} from '@prisma/client';

export class PropertyImagePrismaMapper {
  static toDomain(prismaPropertyImage: PropertyImage): PropertyImageEntity {
    return new PropertyImageEntity(
      {
        propertyId: prismaPropertyImage.propertyId,
        imageUrl: prismaPropertyImage.imageUrl,
        publicUrl: prismaPropertyImage.publicUrl,
        caption: prismaPropertyImage.caption || undefined,
        order: prismaPropertyImage.order,
        isMain: prismaPropertyImage.isMain,
      },
      {
        id: prismaPropertyImage.id,
        createdAt: prismaPropertyImage.createdAt,
        updatedAt: prismaPropertyImage.updatedAt,
      },
    );
  }

  static toPrisma(
    domainPropertyImage: PropertyImageEntity,
  ): Omit<PropertyImage, 'id'> {
    return {
      propertyId: domainPropertyImage.propertyId,
      imageUrl: domainPropertyImage.imageUrl || null,
      publicUrl: domainPropertyImage.publicUrl || null,
      caption: domainPropertyImage.caption || null,
      order: domainPropertyImage.order,
      isMain: domainPropertyImage.isMain,
      createdAt: domainPropertyImage.createdAt,
      updatedAt: domainPropertyImage.updatedAt,
    };
  }
}
