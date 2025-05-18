import {Request, Response} from 'express';
import {
  updateRoleUseCase,
  UpdateRoleUseCase,
} from '@/domain/use-cases/role/update-role.use-case';

export class UpdateRoleController {
  private $updateRoleUseCase: UpdateRoleUseCase;

  constructor(updateRoleUseCase: UpdateRoleUseCase) {
    this.$updateRoleUseCase = updateRoleUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const {name, description} = request.body;

    const role = await this.$updateRoleUseCase.execute({
      id,
      name,
      description,
    });

    return response.status(200).json(role);
  }
}

export const updateRoleController = new UpdateRoleController(updateRoleUseCase);
