import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {PersonEntity} from './person.entity';

export interface AddressProps {
  personId: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  isMain: boolean;

  person?: PersonEntity;
}

export class AddressEntity extends SoftDeletableEntity<AddressProps> {
  personId: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  isMain: boolean;

  person?: PersonEntity;

  constructor(props: AddressProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.personId = props.personId;
    this.street = props.street;
    this.number = props.number;
    this.complement = props.complement;
    this.neighborhood = props.neighborhood;
    this.city = props.city;
    this.state = props.state;
    this.country = props.country;
    this.zipCode = props.zipCode;
    this.isMain = props.isMain;

    this.person = props.person;
  }
}
