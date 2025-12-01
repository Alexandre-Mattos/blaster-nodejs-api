import {PropertyImageEntity} from '@/domain/entities/property/property-image.entity';
import {IPropertyImageRepository} from '@/domain/repositories/property/property-image-repository.interface';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {PropertyImagePrismaMapper} from '@/infra/database/prisma/mapper/prisma-property-image.mapper';

export class PrismaPropertyImageRepository implements IPropertyImageRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(
    propertyImage: PropertyImageEntity,
  ): Promise<PropertyImageEntity> {
    const data = await this.prismaService.propertyImage.create({
      data: {
        id: propertyImage.id,
        ...PropertyImagePrismaMapper.toPrisma(propertyImage),
      },
    });

    return PropertyImagePrismaMapper.toDomain(data);
  }

  async findById(id: string): Promise<PropertyImageEntity | null> {
    const data = await this.prismaService.propertyImage.findFirst({
      where: {
        id,
      },
    });

    if (!data) {
      return null;
    }

    return PropertyImagePrismaMapper.toDomain(data);
  }

  async findByPropertyId(propertyId: string): Promise<PropertyImageEntity[]> {
    const data = await this.prismaService.propertyImage.findMany({
      where: {
        propertyId,
      },
      orderBy: {
        order: 'asc',
      },
    });

    return data.map(item => PropertyImagePrismaMapper.toDomain(item));
  }

  async update(
    id: string,
    propertyImage: PropertyImageEntity,
  ): Promise<PropertyImageEntity> {
    const updated = await this.prismaService.propertyImage.update({
      where: {
        id,
      },
      data: {
        ...PropertyImagePrismaMapper.toPrisma(propertyImage),
      },
    });

    return PropertyImagePrismaMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prismaService.propertyImage.delete({
      where: {
        id,
      },
    });
  }

  async findMainByPropertyId(
    propertyId: string,
  ): Promise<PropertyImageEntity | null> {
    const data = await this.prismaService.propertyImage.findFirst({
      where: {
        propertyId,
        isMain: true,
      },
    });

    if (!data) {
      return null;
    }

    return PropertyImagePrismaMapper.toDomain(data);
  }

  async setMainImage(propertyId: string, imageId: string): Promise<void> {
    await this.prismaService.propertyImage.updateMany({
      where: {
        propertyId,
        isMain: true,
      },
      data: {
        isMain: false,
        updatedAt: new Date(),
      },
    });

    await this.prismaService.propertyImage.update({
      where: {
        id: imageId,
      },
      data: {
        isMain: true,
        updatedAt: new Date(),
      },
    });
  }

  async reorderImages(
    propertyId: string,
    imageOrders: Array<{id: string; order: number}>,
  ): Promise<void> {
    const updatePromises = imageOrders.map(item =>
      this.prismaService.propertyImage.update({
        where: {
          id: item.id,
        },
        data: {
          order: item.order,
          updatedAt: new Date(),
        },
      }),
    );

    await Promise.all(updatePromises);
  }
}

export const propertyImagePrismaRepository = new PrismaPropertyImageRepository(
  prismaService,
);
