import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {UserEntity} from '../user/user.entity';

export interface CompanyProps {
  corporateName: string;
  fantasyName: string;
  document: string;
  isActive: boolean;
  isMainCompany: boolean;
  parentId?: string;
  users?: UserEntity[];
  userCompany?: {
    userId: string;
    companyId: string;
  }[];
  subsidiaries?: CompanyEntity[];
  parent?: CompanyEntity;
  userSubsidiary?: {
    userId: string;
    subsidiaryId: string;
  }[];
}

export class CompanyEntity extends SoftDeletableEntity<CompanyProps> {
  corporateName: string;
  fantasyName: string;
  document: string;
  isActive: boolean;
  isMainCompany: boolean;
  parentId?: string;

  users?: UserEntity[];
  userCompany?: {
    userId: string;
    companyId: string;
  }[];
  subsidiaries?: CompanyEntity[];
  parent?: CompanyEntity;
  userSubsidiary?: {
    userId: string;
    subsidiaryId: string;
  }[];

  constructor(props: CompanyProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.corporateName = props.corporateName;
    this.fantasyName = props.fantasyName;
    this.document = props.document;
    this.isActive = props.isActive;
    this.isMainCompany = props.isMainCompany;
    this.parentId = props.parentId;

    this.users = props.users;
    this.userCompany = props.userCompany;
    this.subsidiaries = props.subsidiaries;
    this.parent = props.parent;
    this.userSubsidiary = props.userSubsidiary;
  }
}
