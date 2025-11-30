import {
  IClassFilter,
  IClassRepository,
} from '@/domain/repositories/class/class-repository.interface';
import {ClassEntity} from '../../entities/class/class.entity';
import {classPrismaRepository} from '@/infra/repositories/class/prisma-class-repository';

export interface IListClassesRequest {
  filter: IClassFilter;
}

export class ListClassesUseCase {
  private $classRepository: IClassRepository;

  constructor(classRepository: IClassRepository) {
    this.$classRepository = classRepository;
  }

  async execute(request: IListClassesRequest): Promise<ClassEntity[]> {
    const classes = await this.$classRepository.findAll(request.filter);

    return classes;
  }
}
export const listClassesUseCase = new ListClassesUseCase(classPrismaRepository);
