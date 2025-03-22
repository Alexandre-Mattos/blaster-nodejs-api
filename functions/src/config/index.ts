import * as dotenv from 'dotenv-safe';

dotenv.config({
  allowEmptyValues: true,
  example: '.env.example',
});

export default () => ({
  environment: process.env.ENV,
  firebase: {
    project_id: process.env.SYSTEM_PROJECT_ID,
    client_email: process.env.SYSTEM_CLIENT_EMAIL,
    storage_bucket: process.env.SYSTEM_BUCKET,
    private_key: process.env.SYSTEM_PRIVATE_KEY,
    api_key: process.env.SYSTEM_AUTH_API_KEY,
    messaging_sender_id: process.env.SYSTEM_MESSAGING_SENDER_ID,
  },
  application: {
    frontend_url: process.env.FRONTEND_URL,
    mongodb_url: process.env.DATABASE_URL,
    base_url: process.env.BASE_URL,
  },
});
