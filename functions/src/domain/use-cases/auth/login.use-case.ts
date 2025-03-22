import {firebaseAuthService} from '@/infra/firebase/firebase-authentication.service';
import {getUserUseCase, GetUserUseCase} from '../user/get-user.use-case';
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
    console.log(user);
    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    const authResult = await firebaseAuthService.loginWithEmailAndPassword(
      request.email,
      request.password,
    );

    return authResult;
  }
}

export const loginUseCase = new LoginUseCase(getUserUseCase);
