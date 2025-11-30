import {Request, Response} from 'express';
import {
  updateStudentUseCase,
  UpdateStudentUseCase,
} from '@/domain/use-cases/student/update-student.use-case';
import {updateStudentSchema} from '@/infra/dtos/student/update-student.dto';
import {validateDTO} from '@/utils/validate.dto';

export class UpdateStudentController {
  private $updateStudentUseCase: UpdateStudentUseCase;

  constructor(updateStudentUseCase: UpdateStudentUseCase) {
    this.$updateStudentUseCase = updateStudentUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const data = validateDTO(updateStudentSchema, request.body);

    const student = await this.$updateStudentUseCase.execute(id, data);

    return response.status(200).json(student);
  }
}

export const updateStudentController = new UpdateStudentController(
  updateStudentUseCase,
);
