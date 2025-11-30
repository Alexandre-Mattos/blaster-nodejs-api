import {StudentEntity} from '@/domain/entities/student/student.entity';

import {IStudentRepository} from '@/domain/repositories/student/student-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {studentPrismaRepository} from '@/infra/repositories/student/prisma-student-repository';

export interface IGetStudentRequest {
  id: string;
  includes?: string[];
}

export class GetStudentUseCase {
  private $studentRepository: IStudentRepository;

  constructor(studentRepository: IStudentRepository) {
    this.$studentRepository = studentRepository;
  }

  async execute(request: IGetStudentRequest): Promise<StudentEntity> {
    const student = await this.$studentRepository.findById(
      request.id,
      request.includes,
    );

    if (!student) {
      throw new ValidationError('Estudante não encontrado');
    }

    return student;
  }
}
export const getStudentUseCase = new GetStudentUseCase(studentPrismaRepository);
