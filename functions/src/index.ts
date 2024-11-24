import { https } from 'firebase-functions/v2';

import { Application } from './application';


const firebaseConfiguration: https.HttpsOptions = {
  memory: '1GiB',
  minInstances: 0,
};

export const api = https.onRequest(firebaseConfiguration, async (req, res) => {
  await Application.build().getServer()(req, res);
});
