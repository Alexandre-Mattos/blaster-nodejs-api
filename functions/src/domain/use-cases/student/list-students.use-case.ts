import {StudentEntity} from '@/domain/entities/student/student.entity';
import {IStudentRepository} from '@/domain/repositories/student/student-repository.interface';
import {IPaginationOptions} from '@/infra/database/prisma/prisma.service';

import {studentPrismaRepository} from '@/infra/repositories/student/prisma-student-repository';

export interface IListStudentsRequest extends IPaginationOptions {
  filters?: Record<string, unknown>;
  includes?: string[];
}

export class ListStudentsUseCase {
  private $studentRepository: IStudentRepository;

  constructor(studentRepository: IStudentRepository) {
    this.$studentRepository = studentRepository;
  }

  async execute(request: IListStudentsRequest): Promise<StudentEntity[]> {
    return this.$studentRepository.findAll(request.filters, request.includes);
  }
}
export const listStudentsUseCase = new ListStudentsUseCase(
  studentPrismaRepository,
);
