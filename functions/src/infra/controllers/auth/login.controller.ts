import {Request, Response} from 'express';
import {loginUseCase} from '@/domain/use-cases/auth/login.use-case';
import {loginUserSchema} from '@/infra/dtos/auth/login.dto';

export class LoginController {
  async handle(req: Request, res: Response): Promise<Response> {
    const loginDto = loginUserSchema.parse(req.body);

    const result = await loginUseCase.execute(loginDto);

    return res.status(200).json({
      data: {
        bearerToken: result.bearerToken,
        refreshToken: result.refreshToken,
        expiresAt: new Date(result.expiresAt),
      },
    });
  }
}

export const loginController = new LoginController();
