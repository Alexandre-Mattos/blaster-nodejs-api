import {IStudentRepository} from '@/domain/repositories/student/student-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {studentPrismaRepository} from '@/infra/repositories/student/prisma-student-repository';
export class DeleteStudentUseCase {
  private $studentRepository: IStudentRepository;

  constructor(studentRepository: IStudentRepository) {
    this.$studentRepository = studentRepository;
  }

  async execute(id: string): Promise<void> {
    const student = await this.$studentRepository.findById(id);
    if (!student) {
      throw new ValidationError('Estudante não encontrado');
    }

    await this.$studentRepository.delete(id);
  }
}

export const deleteStudentUseCase = new DeleteStudentUseCase(
  studentPrismaRepository,
);
