import {UserEntity} from '@/domain/entities/user/user.entity';
import {firebaseAuthService} from '@/infra/firebase/firebase-authentication.service';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {UnauthorizedError} from '@/infra/base/errors';

export interface IValidateBearerTokenRequest {
  bearerToken: string;
  options?: {
    validatePolicies?: boolean;
    validateFinancial?: boolean;
  };
}

export interface IValidateBearerTokenResponse {
  userEntity: UserEntity;
  accessToken: string;
}

export class ValidateBearerTokenUseCase {
  constructor(private userRepository: IUserRepository) {}

  async handle(
    request: IValidateBearerTokenRequest,
  ): Promise<IValidateBearerTokenResponse> {
    const {bearerToken} = request;

    const token = bearerToken.startsWith('Bearer ')
      ? bearerToken.slice(7)
      : bearerToken;

    if (!token) {
      throw new UnauthorizedError('Token de autorização não fornecido');
    }

    const firebaseUser = await firebaseAuthService.validateBearerToken(token);

    const userEntity = await this.userRepository.findByEmail(
      firebaseUser.email!,
      ['role', 'permissions', 'company'],
    );

    if (!userEntity) {
      throw new UnauthorizedError('Usuário não encontrado');
    }

    return {
      userEntity,
      accessToken: token,
    };
  }
}

export const validateBearerTokenUseCase = new ValidateBearerTokenUseCase(
  userPrismaRepository,
);
