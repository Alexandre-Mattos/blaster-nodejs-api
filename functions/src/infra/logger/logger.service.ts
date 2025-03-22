import {logger} from 'firebase-functions';

export class LoggerService {
  static info(message: string, ...args: unknown[]) {
    logger.info(message, ...args);
  }

  static warn(message: string, ...args: unknown[]) {
    logger.warn(message, ...args);
  }

  static error(message: string, error?: unknown) {
    logger.error(message, error);
  }

  static debug(message: string, ...args: unknown[]) {
    logger.debug(message, ...args);
  }

  static log(message: string, ...args: unknown[]) {
    logger.log(message, ...args);
  }
}
