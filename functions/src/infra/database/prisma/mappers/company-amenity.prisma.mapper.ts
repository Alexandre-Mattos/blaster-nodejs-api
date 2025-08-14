import {CompanyAmenity} from '@prisma/client';
import {CompanyAmenityEntity} from '@/domain/entities/company-amenity/company-amenity.entity';

export class CompanyAmenityPrismaMapper {
  static toDomain(raw: CompanyAmenity): CompanyAmenityEntity {
    return new CompanyAmenityEntity(
      {
        companyId: raw.companyId,
        name: raw.name,
        description: raw.description,
        category: raw.category,
        icon: raw.icon,
        isActive: raw.isActive,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );
  }

  static toPrisma(
    entity: CompanyAmenityEntity,
  ): Omit<CompanyAmenity, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      companyId: entity.companyId,
      name: entity.name,
      description: entity.description,
      category: entity.category,
      icon: entity.icon,
      isActive: entity.isActive,
      deletedAt: entity.deletedAt,
    };
  }
}
