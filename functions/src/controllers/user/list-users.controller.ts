import {Request, Response} from 'express';
import {
  listUsersUseCase,
  ListUsersUseCase,
} from '@/domain/use-cases/user/list-users.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {UserFilterDTO} from '@/dtos/user.dto';

export class ListUsersController {
  private $listUsersUseCase: ListUsersUseCase;

  constructor(listUsersUseCase: ListUsersUseCase) {
    this.$listUsersUseCase = listUsersUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const companyId = request.auth?.userEntity.companyId;

    if (!companyId) {
      return response.status(401).json({
        type: 'AUTHENTICATION_ERROR',
        message: 'Usuário não autenticado ou empresa não identificada',
      });
    }

    const queryFilters = validateDTO(UserFilterDTO, request.query);

    const filters = {
      ...queryFilters,
      companyId,
    };

    const users = await this.$listUsersUseCase.execute({
      filters,
      includes: ['company', 'role', 'person', 'role.permissions'],
    });

    return response.status(200).json({
      data: users.map(user => ({
        id: user.id,
        email: user.email,
        lastAccessAt: user.lastAccessAt,
        role: {
          name: user.role?.name,
          permissions: user.role?.permissions?.map(permission => ({
            module: permission.module?.name,
            action: permission.action,
          })),
        },
        person: user.person,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      })),
      count: users.length,
    });
  }
}

export const listUsersController = new ListUsersController(listUsersUseCase);
