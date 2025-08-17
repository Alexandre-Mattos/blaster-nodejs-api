import {firebaseAuthService} from '@/infra/firebase/firebase-authentication.service';
import {getUserUseCase, GetUserUseCase} from '../user/get-user.use-case';
import {UserNotFoundError} from '@/infra/base/errors';
import {ILoginRequest} from './interfaces/login.interface';

export class LoginUseCase {
  private $getUserUseCase: GetUserUseCase;

  constructor(getUserUseCase: GetUserUseCase) {
    this.$getUserUseCase = getUserUseCase;
  }

  async execute(request: ILoginRequest): Promise<{
    bearerToken: string;
    refreshToken: string;
    expiresAt: string;
  }> {
    const user = await this.$getUserUseCase.execute({email: request.email});

    if (!user) {
      throw new UserNotFoundError('Usuário não encontrado para este email');
    }

    const authResult = await firebaseAuthService.loginWithEmailAndPassword(
      request.email,
      request.password,
    );

    return authResult;
  }
}

export const loginUseCase = new LoginUseCase(getUserUseCase);
