import {Request, Response} from 'express';

import {
  getRoleUseCase,
  GetRoleUseCase,
} from '@/domain/use-cases/role/get-role.use-case';

export class GetRoleController {
  private $getRoleUseCase: GetRoleUseCase;

  constructor(getRoleUseCase: GetRoleUseCase) {
    this.$getRoleUseCase = getRoleUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const includes = request.query.includes
      ? String(request.query.includes).split(',')
      : undefined;
    const role = await this.$getRoleUseCase.execute({id, includes});

    return response.status(200).json(role);
  }
}
export const getRoleController = new GetRoleController(getRoleUseCase);
