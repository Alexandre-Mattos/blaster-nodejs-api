import {ContactEntity} from '@/domain/entities/person/contact.entity';
import {IContactRepository} from '@/domain/repositories/person/contact-repository.interface';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';
import {CreateContactInput} from '@/dtos/contact.dto';
import {contactPrismaRepository} from '@/infra/repositories/person/prisma-contact-repository';

export class CreateContactUseCase {
  private $contactRepository: IContactRepository;
  private $personRepository: IPersonRepository;

  constructor(
    contactRepository: IContactRepository,
    personRepository: IPersonRepository,
  ) {
    this.$contactRepository = contactRepository;
    this.$personRepository = personRepository;
  }

  async execute(request: CreateContactInput): Promise<ContactEntity> {
    const person = await this.$personRepository.findById(request.personId);

    if (!person) {
      throw new ValidationError('Pessoa não encontrada');
    }

    if (request.isMain) {
      await this.$contactRepository.unsetMainByType(
        request.personId,
        request.type,
      );
    }

    const contact = new ContactEntity({
      personId: request.personId,
      type: request.type,
      value: request.value,
      isMain: request.isMain,
    });

    const created = await this.$contactRepository.create(contact);

    if (!created) {
      throw new ValidationError('Erro ao criar contato');
    }

    return contact;
  }
}

export const createContactUseCase = new CreateContactUseCase(
  contactPrismaRepository,
  personPrismaRepository,
);
