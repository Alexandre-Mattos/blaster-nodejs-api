import {ClassEntity, ClassStatus} from '@/domain/entities/class/class.entity';
import {IClassRepository} from '@/domain/repositories/class/class-repository.interface';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ILessonRepository} from '@/domain/repositories/lesson/lesson-repository.interface';
import {IStudentRepository} from '@/domain/repositories/student/student-repository.interface';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {ConflictError, NotFoundError} from '@/infra/base/errors/base.error';
import {classPrismaRepository} from '@/infra/repositories/class/prisma-class-repository';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';
import {lessonPrismaRepository} from '@/infra/repositories/lesson/prisma-lesson-repository';
import {studentPrismaRepository} from '@/infra/repositories/student/prisma-student-repository';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';
import {
  createNoteUseCase,
  CreateNoteUseCase,
  ICreateNoteRequest,
} from '../note/create-note.use-case';

export interface ICreateClassRequest {
  userId: string;
  studentId: string;
  lessonId: string;
  companyId: string;
  date: Date;
  status: ClassStatus;
  time: string;
  notes?: Pick<ICreateNoteRequest, 'content'>;
}

export class CreateClassUseCase {
  private $classRepository: IClassRepository;
  private $studentRepository: IStudentRepository;
  private $lessonRepository: ILessonRepository;
  private $userRepository: IUserRepository;
  private $companyRepository: ICompanyRepository;
  private $createNoteUseCase: CreateNoteUseCase;

  constructor(
    classRepository: IClassRepository,
    studentRepository: IStudentRepository,
    lessonRepository: ILessonRepository,
    userRepository: IUserRepository,
    companyRepository: ICompanyRepository,
    createNoteUseCase: CreateNoteUseCase,
  ) {
    this.$classRepository = classRepository;
    this.$createNoteUseCase = createNoteUseCase;
    this.$studentRepository = studentRepository;
    this.$lessonRepository = lessonRepository;
    this.$userRepository = userRepository;
    this.$companyRepository = companyRepository;
  }

  async execute(request: ICreateClassRequest): Promise<ClassEntity> {
    const [company, user, student, lesson] = await Promise.all([
      this.$companyRepository.findById(request.companyId),
      this.$userRepository.findById(request.userId),
      this.$studentRepository.findById(request.studentId),
      this.$lessonRepository.findById(request.lessonId),
    ]);

    if (!company) {
      throw new NotFoundError('Empresa não encontrada');
    }

    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    if (!student) {
      throw new NotFoundError('Estudante não encontrado');
    }

    if (!lesson) {
      throw new NotFoundError('Lição não encontrada');
    }

    const existingClasses = await this.$classRepository.findAll({
      userId: request.userId,
      date: request.date,
      status: [ClassStatus.SCHEDULED],
    });

    if (existingClasses.length > 0) {
      throw new ConflictError('Já existe uma aula agendada para este horário');
    }

    const classEntity = new ClassEntity({
      userId: request.userId,
      studentId: request.studentId,
      lessonId: request.lessonId,
      companyId: request.companyId,
      date: request.date,
      status: request.status,
      time: request.time,
    });

    await this.$classRepository.create(classEntity);

    if (request.notes) {
      await this.$createNoteUseCase.execute({
        userId: request.userId,
        classId: classEntity.id,
        studentId: request.studentId,
        companyId: request.companyId,
        content: request.notes.content,
      });
    }

    return classEntity;
  }
}

export const createClassUseCase = new CreateClassUseCase(
  classPrismaRepository,
  studentPrismaRepository,
  lessonPrismaRepository,
  userPrismaRepository,
  companyPrismaRepository,
  createNoteUseCase,
);
