import {env} from '@/tools/env';
import * as admin from 'firebase-admin';
import {initializeApp} from 'firebase/app';

export class FirebaseService {
  private static firebaseAdminApp: admin.app.App;
  private static firebaseClientApp: ReturnType<typeof initializeApp>;

  static get firebaseAdmin() {
    if (!this.firebaseAdminApp) {
      this.firebaseAdminApp = this.initializeFirebaseAdmin();
    }
    return this.firebaseAdminApp;
  }

  static get firebaseClient() {
    if (!this.firebaseClientApp) {
      this.firebaseClientApp = this.initializeFirebaseClient();
    }
    return this.firebaseClientApp;
  }

  private static initializeFirebaseAdmin() {
    return admin.initializeApp({
      credential: admin.credential.cert({
        projectId: env('firebase.project_id'),
        clientEmail: env('firebase.client_email'),
        privateKey: env('firebase.private_key').replace(/\\n/g, '\n'),
      }),
      storageBucket: env('firebase.storage_bucket'),
    });
  }

  private static initializeFirebaseClient() {
    return initializeApp({
      apiKey: env('firebase.api_key'),
      authDomain: `${env('firebase.project_id')}.firebaseapp.com`,
      projectId: env('firebase.project_id'),
      storageBucket: env('firebase.storage_bucket'),
      messagingSenderId: env('firebase.messaging_sender_id'),
      appId: `1:${env('firebase.messaging_sender_id')}:web:334cd2c23c90414b2d08a4`,
    });
  }
}

export const firebaseService = new FirebaseService();
