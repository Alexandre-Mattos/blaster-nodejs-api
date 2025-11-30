import {Request, Response} from 'express';
import {
  deleteStudentUseCase,
  DeleteStudentUseCase,
} from '@/domain/use-cases/student/delete-student.use-case';

export class DeleteStudentController {
  private $deleteStudentUseCase: DeleteStudentUseCase;

  constructor(deleteStudentUseCase: DeleteStudentUseCase) {
    this.$deleteStudentUseCase = deleteStudentUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    await this.$deleteStudentUseCase.execute(id);

    return response.status(200).json({
      message: 'Estudante excluído com sucesso',
    });
  }
}

export const deleteStudentController = new DeleteStudentController(
  deleteStudentUseCase,
);
