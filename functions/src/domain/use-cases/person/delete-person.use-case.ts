import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';

export class DeletePersonUseCase {
  private $personRepository: IPersonRepository;

  constructor(personRepository: IPersonRepository) {
    this.$personRepository = personRepository;
  }

  async execute(id: string): Promise<boolean> {
    const person = await this.$personRepository.findById(id);

    if (!person) {
      throw new ValidationError('Pessoa não encontrada');
    }

    return this.$personRepository.delete(id);
  }
}

export const deletePersonUseCase = new DeletePersonUseCase(
  personPrismaRepository,
);
