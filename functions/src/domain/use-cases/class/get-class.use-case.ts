import {ClassEntity} from '@/domain/entities/class/class.entity';
import {IClassRepository} from '@/domain/repositories/class/class-repository.interface';
import {NotFoundError} from '@/infra/base/errors/base.error';
import {classPrismaRepository} from '@/infra/repositories/class/prisma-class-repository';

export class GetClassUseCase {
  private $classRepository: IClassRepository;

  constructor(classRepository: IClassRepository) {
    this.$classRepository = classRepository;
  }

  async execute(id: string): Promise<ClassEntity> {
    const classEntity = await this.$classRepository.findById(id);

    if (!classEntity) {
      throw new NotFoundError('Aula não encontrada');
    }

    return classEntity;
  }
}
export const getClassUseCase = new GetClassUseCase(classPrismaRepository);
