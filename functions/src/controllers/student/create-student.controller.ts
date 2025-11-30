import {Request, Response} from 'express';
import {
  createStudentUseCase,
  CreateStudentUseCase,
} from '@/domain/use-cases/student/create-student.use-case';
import {createStudentSchema} from '@/infra/dtos/student/create-student.dto';
import {validateDTO} from '@/utils/validate.dto';

export class CreateStudentController {
  private $createStudentUseCase: CreateStudentUseCase;

  constructor(createStudentUseCase: CreateStudentUseCase) {
    this.$createStudentUseCase = createStudentUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(createStudentSchema, request.body);

    const student = await this.$createStudentUseCase.execute(data);

    return response.status(201).json({
      id: student.id,
      personId: student.personId,
      teacherId: student.teacherId,
      companyId: student.companyId,
      level: student.level,
      progress: student.progress,
      createdAt: student.createdAt,
    });
  }
}

export const createStudentController = new CreateStudentController(
  createStudentUseCase,
);
