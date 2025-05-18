import {ContactEntity} from '@/domain/entities/person/contact.entity';

export interface IContactFilter {
  id?: string | string[];
  personId?: string;
  type?: string;
  subtype?: string;
  isMain?: boolean;
}

export interface IContactRepository {
  findById(id: string): Promise<ContactEntity | null>;
  findAll(filters?: IContactFilter): Promise<ContactEntity[]>;
  create(contact: ContactEntity): Promise<boolean>;
  update(id: string, contact: ContactEntity): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  restore(id: string): Promise<boolean>;
  setAsMain(id: string, personId: string, type: string): Promise<boolean>;
  unsetMainByType(personId: string, type: string): Promise<boolean>;
}
