import {UserEntity} from '../../entities/user/user.entity';
import {IUserRepository} from '../../repositories/user/user-repository.interface';
import {IAuthenticationService} from '../../../infra/firebase/interfaces/authentication.service.interface';
import {AuthenticationError} from '../../errors/authentication.error';
import {TokenExpiredError} from '../../errors/token-expired.error';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';
import {firebaseAuthService} from '@/infra/firebase/firebase-authentication.service';

interface IAuthenticateUserWithBearerTokenRequest {
  bearerToken: string | undefined;
  options?: {
    validatePolicies?: boolean;
  };
}

interface IAuthenticateUserWithBearerTokenResponse {
  userEntity: UserEntity;
}

export class AuthenticateUserWithBearerTokenUseCase {
  private $userRepository: IUserRepository;
  private $authService: IAuthenticationService;

  constructor(
    userRepository: IUserRepository,
    authService: IAuthenticationService,
  ) {
    this.$userRepository = userRepository;
    this.$authService = authService;
  }

  async execute(
    request: IAuthenticateUserWithBearerTokenRequest,
  ): Promise<IAuthenticateUserWithBearerTokenResponse> {
    const {bearerToken} = request;

    if (!bearerToken?.startsWith('Bearer ')) {
      throw new AuthenticationError();
    }

    const token = bearerToken.substring(7);

    const {email} = await this.$authService
      .validateBearerToken(token)
      .catch(() => {
        throw new TokenExpiredError();
      });

    if (!email) {
      throw new AuthenticationError();
    }

    const users = await this.$userRepository.findAll({email});

    if (!users || users.length === 0) {
      throw new AuthenticationError();
    }

    const userEntity = users[0];

    return {
      userEntity: userEntity,
    };
  }
}

export const authenticateUserWithBearerTokenUseCase =
  new AuthenticateUserWithBearerTokenUseCase(
    userPrismaRepository,
    firebaseAuthService,
  );
