import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {RoleEntity} from '../role/role.entity';

export interface PermissionProps {
  name: string;
  description?: string;
  module: string;
  action: string;
  roles?: RoleEntity[];
}

export class PermissionEntity extends SoftDeletableEntity<PermissionProps> {
  name: string;
  description?: string;
  module: string;
  action: string;
  roles?: RoleEntity[];

  constructor(props: PermissionProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.name = props.name;
    this.description = props.description;
    this.module = props.module;
    this.action = props.action;
    this.roles = props.roles;
  }
}
