import {UserEntity} from '@/domain/entities/user/user.entity';
import {RoleTypeEnum} from '@/domain/entities/role/role-type.enum';
import {AuthorizationError} from '@/domain/entities/errors/authorization.error';

export interface IAuthorizeUserUseCase {
  userEntity: UserEntity;
  module: string;
  action: string | string[];
}

export class AuthorizeUserUseCase {
  public execute(request: IAuthorizeUserUseCase): boolean {
    const {userEntity, action, module} = request;

    const actionList = Array.isArray(action) ? action : [action];

    const isUserShouldBypassValidation =
      userEntity.role?.type &&
      [RoleTypeEnum.SUPER_ADMIN].includes(userEntity.role.type);

    if (isUserShouldBypassValidation) {
      return true;
    }

    if (module && !userEntity.role?.hasPermission(module, actionList)) {
      throw new AuthorizationError();
    }

    return true;
  }
}

export const authorizeUserUseCase = new AuthorizeUserUseCase();
