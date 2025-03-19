
import config from '@/config';
import { get } from 'lodash';

export function env<T = string>(key: string): T {
  const item = get(config(), key);

  if (!item) {
    throw new Error('Environment variable ' + key + ' not found');
  }

  return item as T;
}


