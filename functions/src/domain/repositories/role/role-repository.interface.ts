import {RoleEntity} from '@/domain/entities/role/role.entity';

export interface IRoleFilter {
  id?: string | string[];
  name?: string;
}

export interface IRoleRepository {
  findById(id: string, includes?: string[]): Promise<RoleEntity | null>;
  findAll(filters?: IRoleFilter, includes?: string[]): Promise<RoleEntity[]>;
  create(role: RoleEntity): Promise<boolean>;
  update(id: string, role: RoleEntity): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  restore(id: string): Promise<boolean>;
  addPermission(roleId: string, permissionId: string): Promise<boolean>;
  removePermission(roleId: string, permissionId: string): Promise<boolean>;
}
