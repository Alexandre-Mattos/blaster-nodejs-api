import {LessonEntity} from '@/domain/entities/lesson/lesson.entity';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ILessonRepository} from '@/domain/repositories/lesson/lesson-repository.interface';
import {ConflictError, ValidationError} from '@/infra/base/errors/base.error';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';
import {lessonPrismaRepository} from '@/infra/repositories/lesson/prisma-lesson-repository';

export interface ICreateLessonRequest {
  companyId: string;
  studentId: string;
  userId: string;
  title: string;
  description: string;
  materials?: string[];
  level: string;
}

export class CreateLessonUseCase {
  private $lessonRepository: ILessonRepository;
  private $companyRepository: ICompanyRepository;

  constructor(
    lessonRepository: ILessonRepository,
    companyRepository: ICompanyRepository,
  ) {
    this.$lessonRepository = lessonRepository;
    this.$companyRepository = companyRepository;
  }

  async execute(request: ICreateLessonRequest): Promise<LessonEntity> {
    const company = await this.$companyRepository.findById(request.companyId);

    if (!company) {
      throw new ValidationError('Empresa não encontrada');
    }

    const existingLesson = await this.$lessonRepository.findAll({
      title: request.title,
      studentId: request.studentId,
      companyId: request.companyId,
    });

    if (existingLesson.length > 0) {
      throw new ConflictError(
        'Já existe uma lição com este título nesta empresa',
      );
    }

    const lesson = new LessonEntity({
      title: request.title,
      description: request.description,
      materials: request.materials || [],
      level: request.level,
      companyId: request.companyId,
      userId: request.userId,
      studentId: request.studentId,
      lastUsed: null,
    });

    const created = await this.$lessonRepository.create(lesson);

    if (!created) {
      throw new ValidationError('Erro ao criar lição');
    }

    return lesson;
  }
}

export const createLessonUseCase = new CreateLessonUseCase(
  lessonPrismaRepository,
  companyPrismaRepository,
);
