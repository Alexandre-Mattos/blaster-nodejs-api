import {NoteEntity} from '@/domain/entities/note/note.entity';
import {IClassRepository} from '@/domain/repositories/class/class-repository.interface';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {INoteRepository} from '@/domain/repositories/note/note-repository.interface';
import {IStudentRepository} from '@/domain/repositories/student/student-repository.interface';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {NotFoundError, ValidationError} from '@/infra/base/errors/base.error';
import {classPrismaRepository} from '@/infra/repositories/class/prisma-class-repository';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';
import {notePrismaRepository} from '@/infra/repositories/note/prisma-note-repository';
import {studentPrismaRepository} from '@/infra/repositories/student/prisma-student-repository';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';

export interface ICreateNoteRequest {
  userId: string;
  classId: string;
  studentId: string;
  companyId: string;
  content: string;
}

export class CreateNoteUseCase {
  private $noteRepository: INoteRepository;
  private $classRepository: IClassRepository;
  private $studentRepository: IStudentRepository;
  private $userRepository: IUserRepository;
  private $companyRepository: ICompanyRepository;

  constructor(
    noteRepository: INoteRepository,
    classRepository: IClassRepository,
    studentRepository: IStudentRepository,
    userRepository: IUserRepository,
    companyRepository: ICompanyRepository,
  ) {
    this.$noteRepository = noteRepository;
    this.$classRepository = classRepository;
    this.$studentRepository = studentRepository;
    this.$userRepository = userRepository;
    this.$companyRepository = companyRepository;
  }

  async execute(request: ICreateNoteRequest): Promise<NoteEntity> {
    const [company, classEntity, student, user] = await Promise.all([
      this.$companyRepository.findById(request.companyId),
      this.$classRepository.findById(request.classId),
      this.$studentRepository.findById(request.studentId),
      this.$userRepository.findById(request.userId),
    ]);

    if (!company) {
      throw new NotFoundError('Empresa não encontrada');
    }

    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    if (!classEntity) {
      throw new NotFoundError('Aula não encontrada');
    }

    if (!student) {
      throw new NotFoundError('Estudante não encontrado');
    }

    const note = new NoteEntity({
      userId: request.userId,
      classId: request.classId,
      studentId: request.studentId,
      companyId: request.companyId,
      content: request.content,
    });

    await this.$noteRepository.create(note);

    return note;
  }
}

export const createNoteUseCase = new CreateNoteUseCase(
  notePrismaRepository,
  classPrismaRepository,
  studentPrismaRepository,
  userPrismaRepository,
  companyPrismaRepository,
);
