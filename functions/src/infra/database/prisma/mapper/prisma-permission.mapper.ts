import {PermissionEntity} from '@/domain/entities/permission/permission.entity';
import {Permission} from '@prisma/client';

export class PermissionPrismaMapper {
  static toDomain(raw: Permission): PermissionEntity {
    return new PermissionEntity(
      {
        name: raw.name,
        description: raw.description ?? undefined,
        module: raw.module,
        action: raw.action,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );
  }

  static toPrisma(permissionEntity: PermissionEntity): Omit<Permission, 'id'> {
    return {
      name: permissionEntity.name,
      description: permissionEntity.description ?? null,
      module: permissionEntity.module,
      action: permissionEntity.action,
      createdAt: permissionEntity.createdAt,
      updatedAt: permissionEntity.updatedAt,
      deletedAt: permissionEntity.deletedAt,
    };
  }
}
