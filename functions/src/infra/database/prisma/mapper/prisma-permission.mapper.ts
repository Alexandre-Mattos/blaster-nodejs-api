import {PermissionEntity} from '@/domain/entities/permission/permission.entity';
import {Permission, Module} from '@prisma/client';
import {ModulePrismaMapper} from './prisma-module.mapper';

type PermissionWithModule = Permission & {
  module?: Module;
};

export class PermissionPrismaMapper {
  static toDomain(raw: PermissionWithModule): PermissionEntity {
    const permissionEntity = PermissionEntity.create(
      {
        name: raw.name,
        description: raw.description ?? undefined,
        moduleId: raw.moduleId,
        roleIds: raw.roleIds,
        action: raw.action,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );

    if (raw.module) {
      permissionEntity.module = ModulePrismaMapper.toDomain(raw.module);
    }

    return permissionEntity;
  }

  static toPrisma(permissionEntity: PermissionEntity): Omit<Permission, 'id'> {
    return {
      name: permissionEntity.name,
      description: permissionEntity.description ?? null,
      moduleId: permissionEntity.moduleId,
      roleIds: permissionEntity.roleIds,
      action: permissionEntity.action,
      createdAt: permissionEntity.createdAt,
      updatedAt: permissionEntity.updatedAt,
      deletedAt: permissionEntity.deletedAt,
    };
  }
}
