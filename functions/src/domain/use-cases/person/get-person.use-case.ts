import {PersonEntity} from '@/domain/entities/person/person.entity';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';

interface IGetPersonRequest {
  id: string;
  includes?: string[];
}

export class GetPersonUseCase {
  private $personRepository: IPersonRepository;

  constructor(personRepository: IPersonRepository) {
    this.$personRepository = personRepository;
  }

  async execute(request: IGetPersonRequest): Promise<PersonEntity | null> {
    const person = await this.$personRepository.findById(
      request.id,
      request.includes,
    );

    if (!person) {
      return null;
    }

    return person;
  }
}

export const getPersonUseCase = new GetPersonUseCase(personPrismaRepository);
