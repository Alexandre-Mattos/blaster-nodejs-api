import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {UserEntity} from '../user/user.entity';
import {PermissionEntity} from '../permission/permission.entity';
import {CompanyEntity} from '../company/company.entity';
import {RoleTypeEnum} from './role-type.enum';

export interface RoleProps {
  companyId?: string;
  subsidiaryId?: string;
  permissionIds: string[];
  name: string;
  type?: RoleTypeEnum;
  description?: string;
}

export class RoleEntity extends SoftDeletableEntity<RoleProps> {
  companyId?: string;
  subsidiaryId?: string;
  permissionIds: string[];
  name: string;
  type?: RoleTypeEnum;
  description?: string;

  company?: CompanyEntity;
  subsidiary?: CompanyEntity;
  permissions?: PermissionEntity[];
  users?: UserEntity[];

  constructor(props: RoleProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.companyId = props.companyId;
    this.subsidiaryId = props.subsidiaryId;
    this.permissionIds = props.permissionIds;
    this.name = props.name;
    this.type = props.type;
    this.description = props.description;
  }

  static create(
    props: RoleProps,
    base?: ISoftDeletableEntityProps,
  ): RoleEntity {
    return new RoleEntity(props, base);
  }

  hasPermission(module: string, actions: string[]): boolean {
    if (!this.permissions) {
      return false;
    }

    return actions.some(action => {
      return this.permissions!.some(permission => {
        return (
          permission.module?.name === module && permission.action === action
        );
      });
    });
  }
}
