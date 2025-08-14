import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';

import {RoleEntity} from '../role/role.entity';
import {ModuleEntity} from '../module/module.entity';

export interface PermissionProps {
  name: string;
  description?: string;
  moduleId: string;
  roleIds: string[];
  action: string;
}

export class PermissionEntity extends SoftDeletableEntity<PermissionProps> {
  moduleId: string;
  roleIds: string[];
  name: string;
  description?: string;
  action: string;

  // Relações agregadas (opcionais)
  roles?: RoleEntity[];
  module?: ModuleEntity;

  constructor(props: PermissionProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.moduleId = props.moduleId;
    this.roleIds = props.roleIds;
    this.name = props.name;
    this.description = props.description;
    this.action = props.action;
  }

  static create(
    props: PermissionProps,
    base?: ISoftDeletableEntityProps,
  ): PermissionEntity {
    return new PermissionEntity(props, base);
  }
}
