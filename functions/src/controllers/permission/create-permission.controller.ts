import {Request, Response} from 'express';
import {createPermissionUseCase} from '@/domain/use-cases/permission/create-permission.use-case';
import {BaseController} from '../base.controller';

export class CreatePermissionController {
  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const {name, description, module, action} = request.body;

      if (!name || !module || !action) {
        return response.status(400).json({
          message: 'Nome, módulo e ação são obrigatórios',
          code: 'VALIDATION_ERROR',
        });
      }

      const permission = await createPermissionUseCase.execute({
        name,
        description,
        module,
        action,
      });

      return response.status(201).json(permission);
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const createPermissionController = new CreatePermissionController();
