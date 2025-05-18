import {Request, Response} from 'express';
import {
  deletePersonUseCase,
  DeletePersonUseCase,
} from '@/domain/use-cases/person/delete-person.use-case';
import {BaseController} from '../base.controller';

export class DeletePersonController {
  constructor(private deletePersonUseCase: DeletePersonUseCase) {
    super();
  }

  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const {id} = request.params;

      await this.deletePersonUseCase.execute(id);

      return response.status(200).json({
        message: 'Pessoa excluída com sucesso',
      });
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const deletePersonController = new DeletePersonController(
  deletePersonUseCase,
);
