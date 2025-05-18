import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {UserEntity} from '../user/user.entity';
import {CompanyEntity} from '../company/company.entity';
import {AddressEntity} from './address.entity';
import {ContactEntity} from './contact.entity';

export interface PersonProps {
  name: string;
  document: string;
  birthDate?: Date;
  gender?: string;
  nationality?: string;
  maritalStatus?: string;
  occupation?: string;
  companyId: string;

  user?: UserEntity;
  company?: CompanyEntity;
  addresses?: AddressEntity[];
  contacts?: ContactEntity[];
}

export class PersonEntity extends SoftDeletableEntity<PersonProps> {
  name: string;
  document: string;
  birthDate?: Date;
  gender?: string;
  nationality?: string;
  maritalStatus?: string;
  occupation?: string;
  companyId: string;

  user?: UserEntity;
  company?: CompanyEntity;
  addresses?: AddressEntity[];
  contacts?: ContactEntity[];

  constructor(props: PersonProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.name = props.name;
    this.document = props.document;
    this.birthDate = props.birthDate;
    this.gender = props.gender;
    this.nationality = props.nationality;
    this.maritalStatus = props.maritalStatus;
    this.occupation = props.occupation;
    this.companyId = props.companyId;

    this.user = props.user;
    this.company = props.company;
    this.addresses = props.addresses;
    this.contacts = props.contacts;
  }
}
