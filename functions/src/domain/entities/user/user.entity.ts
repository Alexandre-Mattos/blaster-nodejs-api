import {
  type ISoftDeletableEntityProps,
  SoftDeletableEntity,
} from '../base/soft-deletable.entity';
import {CompanyEntity} from '../company/company.entity';
import {RoleEntity} from '../role/role.entity';
import {PersonEntity} from '../person/person.entity';

export interface UserProps {
  companyId: string;
  email: string;
  roleId: string;
  personId: string;
  lastAccessAt?: Date;
  userCompany?: {
    companyId: string;
    userId: string;
  }[];
  userSubsidiary?: {
    subsidiaryId: string;
    userId: string;
  }[];
}

export class UserEntity extends SoftDeletableEntity<UserProps> {
  companyId: string;
  email: string;
  roleId: string;
  personId: string;
  lastAccessAt?: Date;

  company?: CompanyEntity;
  role?: RoleEntity;
  person?: PersonEntity; // Adicionando a relação com Person
  userCompany?: {
    userId: string;
    companyId: string;
  }[];
  userSubsidiary?: {
    userId: string;
    subsidiaryId: string;
  }[];

  constructor(props: UserProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.companyId = props.companyId;
    this.email = props.email;
    this.roleId = props.roleId;
    this.personId = props.personId;
    this.lastAccessAt = props.lastAccessAt;
    this.userCompany = props.userCompany;
    this.userSubsidiary = props.userSubsidiary;
  }
}
