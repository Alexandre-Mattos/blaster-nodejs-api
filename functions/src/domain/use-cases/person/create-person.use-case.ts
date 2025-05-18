import {randomUUID} from 'crypto';
import {PersonEntity} from '@/domain/entities/person/person.entity';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {ValidationError, ConflictError} from '@/infra/base/errors/base.error';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';

interface ICreatePersonRequest {
  name: string;
  document: string;
  birthDate?: Date;
  gender?: string;
  nationality?: string;
  maritalStatus?: string;
  occupation?: string;
  companyId: string;
}

export class CreatePersonUseCase {
  private $personRepository: IPersonRepository;

  constructor(personRepository: IPersonRepository) {
    this.$personRepository = personRepository;
  }

  async execute(request: ICreatePersonRequest): Promise<PersonEntity> {
    const existingPerson = await this.$personRepository.findByDocument(
      request.document,
    );

    if (existingPerson) {
      throw new ConflictError(
        'Já existe uma pessoa cadastrada com este documento',
      );
    }

    const person = new PersonEntity({
      name: request.name,
      document: request.document,
      birthDate: request.birthDate,
      gender: request.gender,
      nationality: request.nationality,
      maritalStatus: request.maritalStatus,
      occupation: request.occupation,
      companyId: request.companyId,
    });

    const created = await this.$personRepository.create(person);

    if (!created) {
      throw new ValidationError('Erro ao criar pessoa');
    }

    return person;
  }
}

export const createPersonUseCase = new CreatePersonUseCase(
  personPrismaRepository,
);
