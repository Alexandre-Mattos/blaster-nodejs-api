import {Response} from 'express';
import {getAuthorizedUserUseCase} from '@/domain/use-cases/auth/get-authorized-user.use-case';
import {AuthenticatedRequest} from '@/infra/middlewares/auth.middleware';

export class GetAuthorizedUserController {
  async handle(req: AuthenticatedRequest, res: Response): Promise<Response> {
    if (!req.auth?.userEntity.email) {
      return res.status(401).json({
        error: 'Usuário não autenticado',
      });
    }

    const userEntity = await getAuthorizedUserUseCase.execute({
      email: req.auth.userEntity.email,
    });

    return res.status(200).json({
      data: {
        user: {
          id: userEntity.id,
          email: userEntity.email,
          person: userEntity.person,
          company: userEntity.company,
          role: {
            name: userEntity.role?.name,
          },
          userCompany: userEntity.userCompany,
          userSubsidiary: userEntity.userSubsidiary,
          createdAt: userEntity.createdAt,
          updatedAt: userEntity.updatedAt,
        },
      },
    });
  }
}

export const getAuthorizedUserController = new GetAuthorizedUserController();
