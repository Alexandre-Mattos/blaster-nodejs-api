import {StudentEntity} from '@/domain/entities/student/student.entity';
import {IStudentRepository} from '@/domain/repositories/student/student-repository.interface';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {CreateStudentDTO} from '@/infra/dtos/student/create-student.dto';
import {studentPrismaRepository} from '@/infra/repositories/student/prisma-student-repository';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';
import {ConflictError, NotFoundError} from '@/infra/base/errors/base.error';

export class CreateStudentUseCase {
  private $studentRepository: IStudentRepository;
  private $personRepository: IPersonRepository;
  private $userRepository: IUserRepository;
  private $companyRepository: ICompanyRepository;

  constructor(
    studentRepository: IStudentRepository,
    personRepository: IPersonRepository,
    userRepository: IUserRepository,
    companyRepository: ICompanyRepository,
  ) {
    this.$studentRepository = studentRepository;
    this.$personRepository = personRepository;
    this.$userRepository = userRepository;
    this.$companyRepository = companyRepository;
  }

  async execute(data: CreateStudentDTO): Promise<StudentEntity> {
    const [person, teacher, company] = await Promise.all([
      this.$personRepository.findById(data.personId),
      this.$userRepository.findById(data.teacherId),
      this.$companyRepository.findById(data.companyId),
    ]);

    if (!person) {
      throw new NotFoundError('Pessoa não encontrada');
    }

    if (!teacher) {
      throw new NotFoundError('Professor não encontrado');
    }

    if (!company) {
      throw new NotFoundError('Empresa não encontrada');
    }

    const existingStudents = await this.$studentRepository.findAll({
      personId: data.personId,
    });

    if (existingStudents.length > 0) {
      throw new ConflictError(
        'Já existe um estudante cadastrado para esta pessoa',
      );
    }

    const student = new StudentEntity({
      personId: data.personId,
      teacherId: data.teacherId,
      companyId: data.companyId,
      level: data.level,
      progress: data.progress,
    });

    await this.$studentRepository.create(student);

    return student;
  }
}

export const createStudentUseCase = new CreateStudentUseCase(
  studentPrismaRepository,
  personPrismaRepository,
  userPrismaRepository,
  companyPrismaRepository,
);
