import {PermissionEntity} from '@/domain/entities/permission/permission.entity';

export interface IPermissionFilter {
  id?: string | string[];
  name?: string | string[];
  module?: string;
  action?: string;
}

export interface IPermissionRepository {
  findById(id: string, includes?: string[]): Promise<PermissionEntity | null>;
  findAll(
    filters?: IPermissionFilter,
    includes?: string[],
  ): Promise<PermissionEntity[]>;
  create(permission: PermissionEntity): Promise<boolean>;
  update(id: string, permission: PermissionEntity): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  restore(id: string): Promise<boolean>;
}
