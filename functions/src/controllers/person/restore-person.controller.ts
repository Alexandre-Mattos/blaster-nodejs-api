import {Request, Response} from 'express';
import {
  restorePersonUseCase,
  RestorePersonUseCase,
} from '@/domain/use-cases/person/restore-person.use-case';

export class RestorePersonController {
  private $restorePersonUseCase: RestorePersonUseCase;

  constructor(restorePersonUseCase: RestorePersonUseCase) {
    this.$restorePersonUseCase = restorePersonUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    await this.$restorePersonUseCase.execute(id);

    return response.status(200).json({
      message: 'Pessoa restaurada com sucesso',
    });
  }
}

export const restorePersonController = new RestorePersonController(
  restorePersonUseCase,
);
