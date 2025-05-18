import {PersonEntity} from '@/domain/entities/person/person.entity';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';

interface IListPersonsRequest {
  filters?: {
    name?: string;
    document?: string;
    companyId?: string;
  };
  includes?: string[];
}

export class ListPersonsUseCase {
  private $personRepository: IPersonRepository;

  constructor(personRepository: IPersonRepository) {
    this.$personRepository = personRepository;
  }

  async execute(request: IListPersonsRequest): Promise<PersonEntity[]> {
    return this.$personRepository.findAll(request.filters, request.includes);
  }
}

export const listPersonsUseCase = new ListPersonsUseCase(
  personPrismaRepository,
);
