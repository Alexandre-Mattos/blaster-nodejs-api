import {IClassRepository} from '@/domain/repositories/class/class-repository.interface';
import {NotFoundError} from '@/infra/base/errors/base.error';
import {classPrismaRepository} from '@/infra/repositories/class/prisma-class-repository';

export class DeleteClassUseCase {
  private $classRepository: IClassRepository;

  constructor(classRepository: IClassRepository) {
    this.$classRepository = classRepository;
  }

  async execute(id: string): Promise<void> {
    const classEntity = await this.$classRepository.findById(id);

    if (!classEntity) {
      throw new NotFoundError('Class not found');
    }

    await this.$classRepository.delete(id);
  }
}

export const deleteClassUseCase = new DeleteClassUseCase(classPrismaRepository);
