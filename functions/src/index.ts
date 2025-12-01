import {https} from 'firebase-functions/v2';
import {Application} from './application';

const firebaseConfiguration: https.HttpsOptions = {
  minInstances: 0,
  maxInstances: 10,
  region: 'southamerica-east1',
  memory: '512MiB',
  timeoutSeconds: 300,
  concurrency: 80,
  invoker: 'public',
};

const app = Application.build().getServer();

export const api = https.onRequest(firebaseConfiguration, app);
