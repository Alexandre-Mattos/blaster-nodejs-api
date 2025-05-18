import {Request, Response} from 'express';
import {
  deletePersonUseCase,
  DeletePersonUseCase,
} from '@/domain/use-cases/person/delete-person.use-case';

export class DeletePersonController {
  private $deletePersonUseCase: DeletePersonUseCase;

  constructor(deletePersonUseCase: DeletePersonUseCase) {
    this.$deletePersonUseCase = deletePersonUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    await this.$deletePersonUseCase.execute(id);

    return response.status(200).json({
      message: 'Pessoa excluída com sucesso',
    });
  }
}

export const deletePersonController = new DeletePersonController(
  deletePersonUseCase,
);
