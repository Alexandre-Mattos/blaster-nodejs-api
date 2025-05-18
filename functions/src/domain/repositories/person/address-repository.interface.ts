import {AddressEntity} from '@/domain/entities/person/address.entity';

export interface IAddressFilter {
  id?: string | string[];
  personId?: string;
  isMain?: boolean;
}

export interface IAddressRepository {
  findById(id: string): Promise<AddressEntity | null>;
  findAll(filters?: IAddressFilter): Promise<AddressEntity[]>;
  create(address: AddressEntity): Promise<boolean>;
  update(id: string, address: AddressEntity): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  restore(id: string): Promise<boolean>;
  setAsMain(id: string, personId: string): Promise<boolean>;
  unsetMainByPerson(personId: string): Promise<boolean>;
}
