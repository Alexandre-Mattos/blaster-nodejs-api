import {
  getAuth as getClientAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  AuthErrorCodes,
} from 'firebase/auth';
import {getAuth as getAdminAuth} from 'firebase-admin/auth';
import {FirebaseService} from './firebase.service';
import {
  IAuthenticationService,
  IAuthCreateUserRequest,
  IAuthCreateUserResponse,
} from './interfaces/authentication.service.interface';

export class FirebaseAuthenticationService implements IAuthenticationService {
  async loginWithEmailAndPassword(email: string, password: string) {
    try {
      console.log(email, password);
      const {user} = await signInWithEmailAndPassword(
        getClientAuth(FirebaseService.firebaseClient),
        email,
        password,
      );

      const idToken = await user.getIdTokenResult(true);

      return {
        bearerToken: idToken.token,
        refreshToken: user.refreshToken,
        expiresAt: idToken.expirationTime,
      };
    } catch (err) {
      switch (err) {
        case AuthErrorCodes.INVALID_LOGIN_CREDENTIALS:
          throw new Error('Credenciais de login inválidas.');
        default:
          throw new Error(`Erro ao fazer login: ${err}`);
      }
    }
  }

  async validateBearerToken(bearerToken: string) {
    try {
      const userFirebase = await getAdminAuth(
        FirebaseService.firebaseAdmin,
      ).verifyIdToken(bearerToken);

      return {
        uid: userFirebase.uid,
        email: userFirebase.email,
      };
    } catch (error) {
      throw new Error('Token expirado ou inválido.');
    }
  }

  async createUser(
    userData: IAuthCreateUserRequest,
  ): Promise<IAuthCreateUserResponse> {
    try {
      const {user} = await createUserWithEmailAndPassword(
        getClientAuth(FirebaseService.firebaseClient),
        userData.email,
        userData.password,
      );

      const idToken = await user.getIdTokenResult(true);

      return {
        bearerToken: idToken.token,
        refreshToken: user.refreshToken,
        expiresAt: idToken.expirationTime,
      };
    } catch (error) {
      throw new Error(`Erro ao criar usuário: ${error}`);
    }
  }
  async changePassword(request: IAuthCreateUserRequest): Promise<boolean> {
    try {
      const firebaseUser = await this.getUserByEmail(request.email);

      await getAdminAuth(FirebaseService.firebaseAdmin).updateUser(
        firebaseUser.uid,
        {
          password: request.password,
        },
      );

      return true;
    } catch (error) {
      throw new Error(`Erro ao alterar senha: ${error}`);
    }
  }
  async refreshToken() {
    try {
      const auth = getClientAuth(FirebaseService.firebaseClient);

      if (!auth.currentUser) {
        return null;
      }

      const refreshedToken = await auth.currentUser.getIdTokenResult(true);

      if (!refreshedToken) {
        return null;
      }

      return {
        bearerToken: refreshedToken.token,
        expiresAt: refreshedToken.expirationTime,
      };
    } catch (error) {
      throw new Error(`Erro ao renovar token: ${error}`);
    }
  }

  private async getUserByEmail(email: string) {
    try {
      const userData = await getAdminAuth(
        FirebaseService.firebaseAdmin,
      ).getUserByEmail(email);

      return {
        uid: userData.uid,
        email: userData.email,
      };
    } catch (error) {
      throw new Error(`Usuário não encontrado: ${error}`);
    }
  }

  async getUserByUid(uid: string) {
    try {
      const userData = await getAdminAuth(
        FirebaseService.firebaseAdmin,
      ).getUser(uid);

      return {
        uid: userData.uid,
        email: userData.email,
      };
    } catch (error) {
      throw new Error(`Usuário não encontrado: ${error}`);
    }
  }
}

export const firebaseAuthService = new FirebaseAuthenticationService();
