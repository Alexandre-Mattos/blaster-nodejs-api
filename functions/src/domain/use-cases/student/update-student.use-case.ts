import {StudentEntity} from '@/domain/entities/student/student.entity';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {IStudentRepository} from '@/domain/repositories/student/student-repository.interface';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {NotFoundError, ValidationError} from '@/infra/base/errors/base.error';
import {UpdateStudentDTO} from '@/infra/dtos/student/update-student.dto';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';
import {studentPrismaRepository} from '@/infra/repositories/student/prisma-student-repository';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';

export class UpdateStudentUseCase {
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

  async execute(id: string, data: UpdateStudentDTO): Promise<StudentEntity> {
    const student = await this.$studentRepository.findById(id);
    if (!student) {
      throw new NotFoundError('Estudante não encontrado');
    }

    if (data.personId) {
      const person = await this.$personRepository.findById(data.personId);
      if (!person) {
        throw new ValidationError('Pessoa não encontrada');
      }
      student.personId = data.personId;
    }

    if (data.teacherId) {
      const teacher = await this.$userRepository.findById(data.teacherId);
      if (!teacher) {
        throw new ValidationError('Professor não encontrado');
      }
      student.teacherId = data.teacherId;
    }

    if (data.companyId) {
      const company = await this.$companyRepository.findById(data.companyId);
      if (!company) {
        throw new ValidationError('Empresa não encontrada');
      }
      student.companyId = data.companyId;
    }

    if (data.level) {
      student.level = data.level;
    }

    if (data.progress) {
      student.progress = data.progress;
    }

    await this.$studentRepository.update(id, student);

    return student;
  }
}

export const updateStudentUseCase = new UpdateStudentUseCase(
  studentPrismaRepository,
  personPrismaRepository,
  userPrismaRepository,
  companyPrismaRepository,
);
