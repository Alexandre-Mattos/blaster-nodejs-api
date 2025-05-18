import {Request, Response} from 'express';
import {
  deleteRoleUseCase,
  DeleteRoleUseCase,
} from '@/domain/use-cases/role/delete-role.use-case';

export class DeleteRoleController {
  private $deleteRoleUseCase: DeleteRoleUseCase;

  constructor(deleteRoleUseCase: DeleteRoleUseCase) {
    this.$deleteRoleUseCase = deleteRoleUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    await this.$deleteRoleUseCase.execute(id);

    return response.status(200).json({
      message: 'Papel excluído com sucesso',
    });
  }
}

export const deleteRoleController = new DeleteRoleController(deleteRoleUseCase);
