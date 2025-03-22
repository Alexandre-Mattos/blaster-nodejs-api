import {
  getAuth as getClientAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  AuthErrorCodes,
} from 'firebase/auth';
import {getAuth as getAdminAuth} from 'firebase-admin/auth';
import {FirebaseService} from './firebase.service';

class FirebaseAuthenticationService {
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

  async createUser(email: string, password: string) {
    try {
      const {user} = await createUserWithEmailAndPassword(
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
    } catch (error) {
      throw new Error(`Erro ao criar usuário: ${error}`);
    }
  }

  async changePassword(email: string, password: string) {
    try {
      const firebaseUser = await this.getUserByEmail(email);

      await getAdminAuth(FirebaseService.firebaseAdmin).updateUser(
        firebaseUser.uid,
        {
          password,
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
}

export const firebaseAuthService = new FirebaseAuthenticationService();
