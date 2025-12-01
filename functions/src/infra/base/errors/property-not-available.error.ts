import {BaseError} from './base.error';

export class PropertyNotAvailableError extends BaseError {
  constructor(startDate: string, endDate: string) {
    super({
      name: 'PROPERTY_NOT_AVAILABLE',
      message: `Propriedade não está disponível no período de ${startDate} a ${endDate}`,
      statusCode: 409,
    });
  }
}
