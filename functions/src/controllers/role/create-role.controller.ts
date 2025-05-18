import {Request, Response} from 'express';

import {
  createRoleUseCase,
  CreateRoleUseCase,
} from '@/domain/use-cases/role/create-role.use-case';

export class CreateRoleController {
  private $createRoleUseCase: CreateRoleUseCase;

  constructor(createRoleUseCase: CreateRoleUseCase) {
    this.$createRoleUseCase = createRoleUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {name, description} = request.body;

    const role = await this.$createRoleUseCase.execute({
      name,
      description,
    });

    return response.status(201).json(role);
  }
}
export const createRoleController = new CreateRoleController(createRoleUseCase);
