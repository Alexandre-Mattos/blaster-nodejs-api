import {Request, Response} from 'express';
import {
  createUserUseCase,
  CreateUserUseCase,
} from '@/domain/use-cases/user/create-user.use-case';
import {createUserSchema} from '@/infra/dtos/user/create-user.dto';
import {validateDTO} from '@/utils/validate.dto';

export class CreateUserController {
  private $createUserUseCase: CreateUserUseCase;

  constructor(createUserUseCase: CreateUserUseCase) {
    this.$createUserUseCase = createUserUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(createUserSchema, request.body);

    const user = await this.$createUserUseCase.execute(data);

    const userResponse = {
      id: user.id,
      email: user.email,
      companyId: user.companyId,
      roleId: user.roleId,
      personId: user.personId,
      createdAt: user.createdAt,
      message: 'Usuário criado com sucesso',
    };

    return response.status(201).json(userResponse);
  }
}

export const createUserController = new CreateUserController(createUserUseCase);
