import {Request, Response} from 'express';
import {
  RestorePropertyUseCase,
  restorePropertyUseCase,
} from '@/domain/use-cases/property/restore-property.use-case';

export class RestorePropertyController {
  constructor(private restorePropertyUseCase: RestorePropertyUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    const property = await this.restorePropertyUseCase.execute(id);

    return response.status(200).json({
      message: 'Propriedade restaurada com sucesso',
      data: property,
    });
  }
}

export const restorePropertyController = new RestorePropertyController(
  restorePropertyUseCase,
);
