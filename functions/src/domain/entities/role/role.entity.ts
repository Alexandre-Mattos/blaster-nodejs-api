import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {UserEntity} from '../user/user.entity';
import {PermissionEntity} from '../permission/permission.entity';

export interface RoleProps {
  name: string;
  description?: string;
  users?: UserEntity[];
  permissions?: {
    roleId: string;
    permissionId: string;
    permission?: PermissionEntity;
  }[];
}

export class RoleEntity extends SoftDeletableEntity<RoleProps> {
  name: string;
  description?: string;
  users?: UserEntity[];
  permissions?: {
    roleId: string;
    permissionId: string;
    permission?: PermissionEntity;
  }[];

  constructor(props: RoleProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.name = props.name;
    this.description = props.description;
    this.users = props.users;
    this.permissions = props.permissions;
  }
}
