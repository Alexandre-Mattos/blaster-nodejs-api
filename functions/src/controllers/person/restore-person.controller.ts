import {Request, Response} from 'express';
import {
  restorePersonUseCase,
  RestorePersonUseCase,
} from '@/domain/use-cases/person/restore-person.use-case';
import {BaseController} from '../base.controller';

export class RestorePersonController {
  constructor(private restorePersonUseCase: RestorePersonUseCase) {
    super();
  }

  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const {id} = request.params;

      await this.restorePersonUseCase.execute(id);

      return response.status(200).json({
        message: 'Pessoa restaurada com sucesso',
      });
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const restorePersonController = new RestorePersonController(
  restorePersonUseCase,
);
