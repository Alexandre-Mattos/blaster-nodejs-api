import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {PersonEntity} from './person.entity';

export enum ContactType {
  EMAIL = 'email',
  PHONE = 'phone',
  MOBILE = 'mobile',
}

export interface ContactProps {
  personId: string;
  type: ContactType;
  value: string;
  isMain: boolean;

  person?: PersonEntity;
}

export class ContactEntity extends SoftDeletableEntity<ContactProps> {
  personId: string;
  type: ContactType | string;
  value: string;
  isMain: boolean;

  person?: PersonEntity;

  constructor(props: ContactProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.personId = props.personId;
    this.type = props.type;
    this.value = props.value;
    this.isMain = props.isMain;

    this.person = props.person;
  }
}
