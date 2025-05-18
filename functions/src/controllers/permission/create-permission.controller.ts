import {Request, Response} from 'express';
import {createPermissionUseCase} from '@/domain/use-cases/permission/create-permission.use-case';

export class CreatePermissionController {
  async handle(request: Request, response: Response): Promise<Response> {
    const {name, description, module, action} = request.body;

    const permission = await createPermissionUseCase.execute({
      name,
      description,
      module,
      action,
    });

    return response.status(201).json(permission);
  }
}

export const createPermissionController = new CreatePermissionController();
