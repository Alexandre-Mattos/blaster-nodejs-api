import {PersonEntity} from '@/domain/entities/person/person.entity';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {ValidationError, ConflictError} from '@/infra/base/errors/base.error';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';

interface IUpdatePersonRequest {
  name?: string;
  document?: string;
  birthDate?: Date;
  gender?: string;
  nationality?: string;
  maritalStatus?: string;
  occupation?: string;
}

export class UpdatePersonUseCase {
  private $personRepository: IPersonRepository;

  constructor(personRepository: IPersonRepository) {
    this.$personRepository = personRepository;
  }

  async execute(
    id: string,
    request: IUpdatePersonRequest,
  ): Promise<PersonEntity | null> {
    const person = await this.$personRepository.findById(id);

    if (!person) {
      throw new ValidationError('Pessoa não encontrada');
    }

    if (request.document && request.document !== person.document) {
      const existingPerson = await this.$personRepository.findByDocument(
        request.document,
      );

      if (existingPerson && existingPerson.id !== id) {
        throw new ConflictError(
          'Já existe uma pessoa cadastrada com este documento',
        );
      }
    }

    person.update(request);

    const updated = await this.$personRepository.update(id, person);

    if (!updated) {
      throw new ValidationError('Erro ao atualizar pessoa');
    }

    return person;
  }
}

export const updatePersonUseCase = new UpdatePersonUseCase(
  personPrismaRepository,
);
