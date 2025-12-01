import {firebaseAuthService} from '@/infra/firebase/firebase-authentication.service';
import {getUserUseCase, GetUserUseCase} from '../user/get-user.use-case';
import {UserNotFoundError} from '@/infra/base/errors';
import {ILoginRequest} from './interfaces/login.interface';
import {
  updateUserLastAccessUseCase,
  UpdateUserLastAccessUseCase,
} from '../user/update-user-last-access.use-case';

export class LoginUseCase {
  private $getUserUseCase: GetUserUseCase;
  private $updateUserLastAccessUseCase: UpdateUserLastAccessUseCase;

  constructor(
    getUserUseCase: GetUserUseCase,
    updateUserLastAccessUseCase: UpdateUserLastAccessUseCase,
  ) {
    this.$getUserUseCase = getUserUseCase;
    this.$updateUserLastAccessUseCase = updateUserLastAccessUseCase;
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

    // Atualizar último acesso do usuário
    await this.$updateUserLastAccessUseCase.execute(user.id);

    return authResult;
  }
}

export const loginUseCase = new LoginUseCase(
  getUserUseCase,
  updateUserLastAccessUseCase,
);
