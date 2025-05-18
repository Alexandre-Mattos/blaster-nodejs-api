import {PersonEntity} from '@/domain/entities/person/person.entity';

export interface IPersonFilter {
  id?: string | string[];
  name?: string;
  document?: string;
  companyId?: string;
}

export interface IPersonRepository {
  findById(id: string, includes?: string[]): Promise<PersonEntity | null>;
  findByDocument(document: string): Promise<PersonEntity | null>;
  findAll(
    filters?: IPersonFilter,
    includes?: string[],
  ): Promise<PersonEntity[]>;
  create(person: PersonEntity): Promise<boolean>;
  update(id: string, person: PersonEntity): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  restore(id: string): Promise<boolean>;
  addAddress(personId: string, addressId: string): Promise<boolean>;
  addContact(personId: string, contactId: string): Promise<boolean>;
}
