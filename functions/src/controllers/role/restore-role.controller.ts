import {Request, Response} from 'express';
import {
  restoreRoleUseCase,
  RestoreRoleUseCase,
} from '@/domain/use-cases/role/restore-role.use-case';

export class RestoreRoleController {
  private $restoreRoleUseCase: RestoreRoleUseCase;

  constructor(restoreRoleUseCase: RestoreRoleUseCase) {
    this.$restoreRoleUseCase = restoreRoleUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    await this.$restoreRoleUseCase.execute(id);

    return response.status(200).json({
      message: 'Cargo restaurado com sucesso',
    });
  }
}

export const restoreRoleController = new RestoreRoleController(
  restoreRoleUseCase,
);
