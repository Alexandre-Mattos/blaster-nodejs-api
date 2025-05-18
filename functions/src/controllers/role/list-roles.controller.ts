import {Request, Response} from 'express';
import {
  listRolesUseCase,
  ListRolesUseCase,
} from '@/domain/use-cases/role/list-roles.use-case';

export class ListRolesController {
  private $listRolesUseCase: ListRolesUseCase;

  constructor(listRolesUseCase: ListRolesUseCase) {
    this.$listRolesUseCase = listRolesUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const filters = request.query || {};
    const includes = request.query.includes
      ? String(request.query.includes).split(',')
      : undefined;

    const roles = await this.$listRolesUseCase.execute({
      filters,
      includes,
    });

    return response.status(200).json(roles);
  }
}

export const listRolesController = new ListRolesController(listRolesUseCase);
