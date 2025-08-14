import {RoleEntity} from '@/domain/entities/role/role.entity';
import {RoleTypeEnum} from '@/domain/entities/role/role-type.enum';
import {Permission, Role, Company} from '@prisma/client';
import {PermissionPrismaMapper} from './prisma-permission.mapper';
import {CompanyPrismaMapper} from './prisma-company.mapper';

type RoleWithRelations = Role & {
  permissions?: Permission[];
  company?: Company;
};

export class RolePrismaMapper {
  static toDomain(raw: RoleWithRelations): RoleEntity {
    const roleEntity = RoleEntity.create(
      {
        companyId: raw.companyId ?? undefined,
        subsidiaryId: raw.subsidiaryId ?? undefined,
        permissionIds: raw.permissionIds,
        name: raw.name,
        type: (raw.type as RoleTypeEnum) ?? undefined,
        description: raw.description ?? undefined,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );

    // Agregar relações se estiverem presentes
    if (raw.permissions) {
      roleEntity.permissions = raw.permissions.map(permission =>
        PermissionPrismaMapper.toDomain({...permission, module: undefined}),
      );
    }

    if (raw.company) {
      roleEntity.company = CompanyPrismaMapper.toDomain(raw.company);
    }

    return roleEntity;
  }

  static toPrisma(roleEntity: RoleEntity): Omit<Role, 'id'> {
    return {
      companyId: roleEntity.companyId ?? null,
      subsidiaryId: roleEntity.subsidiaryId ?? null,
      permissionIds: roleEntity.permissionIds,
      name: roleEntity.name,
      type: roleEntity.type ?? null,
      description: roleEntity.description ?? null,
      createdAt: roleEntity.createdAt,
      updatedAt: roleEntity.updatedAt,
      deletedAt: roleEntity.deletedAt,
    };
  }
}
