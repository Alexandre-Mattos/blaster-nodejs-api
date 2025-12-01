import {ModuleEntity} from '@/domain/entities/module/module.entity';
import {Module} from '@prisma/client';

export class ModulePrismaMapper {
  static toDomain(raw: Module): ModuleEntity {
    return new ModuleEntity(
      {
        name: raw.name,
        description: raw.description ?? undefined,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );
  }

  static toPrisma(moduleEntity: ModuleEntity): Omit<Module, 'id'> {
    return {
      name: moduleEntity.name,
      description: moduleEntity.description ?? null,
      createdAt: moduleEntity.createdAt,
      updatedAt: moduleEntity.updatedAt,
      deletedAt: moduleEntity.deletedAt,
    };
  }
}
