import {https} from 'firebase-functions/v2';
import {Application} from './application';

// Ensure DATABASE_URL is available for Prisma
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL =
    'mongodb+srv://alexandremattos:lzouXPxju8rEHZrL@locare-production.bnkhz.mongodb.net/locare-production';
}

const firebaseConfiguration: https.HttpsOptions = {
  minInstances: 0,
  maxInstances: 10,
  region: 'southamerica-east1',
  memory: '512MiB',
  timeoutSeconds: 300,
  concurrency: 80,
  invoker: 'public',
};

// Use your Application class
const app = Application.build().getServer();

export const api = https.onRequest(firebaseConfiguration, app);
