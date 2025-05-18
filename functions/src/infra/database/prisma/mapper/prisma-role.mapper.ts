import {RoleEntity} from '@/domain/entities/role/role.entity';
import {Role} from '@prisma/client';

export class RolePrismaMapper {
  static toDomain(raw: Role): RoleEntity {
    return new RoleEntity(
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
  static toPrisma(role: RoleEntity): Omit<Role, 'id'> {
    return {
      name: role.name,
      description: role.description ?? null,
      createdAt: role.createdAt,
      deletedAt: role.deletedAt,
      updatedAt: role.updatedAt,
    };
  }
}
