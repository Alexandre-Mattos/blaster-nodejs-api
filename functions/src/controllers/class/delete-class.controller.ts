import {
  deleteClassUseCase,
  DeleteClassUseCase,
} from '@/domain/use-cases/class/delete-class.use-case';
import {Request, Response} from 'express';

export class DeleteClassController {
  private $deleteClassUseCase: DeleteClassUseCase;

  constructor(deleteClassUseCase: DeleteClassUseCase) {
    this.$deleteClassUseCase = deleteClassUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    await this.$deleteClassUseCase.execute(id);

    return response.status(200).json({
      message: 'Aula deletada com sucesso',
    });
  }
}

export const deleteClassController = new DeleteClassController(
  deleteClassUseCase,
);
