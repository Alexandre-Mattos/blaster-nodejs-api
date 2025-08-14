import {Request, Response} from 'express';
import {
  GetPropertyUseCase,
  getPropertyUseCase,
} from '@/domain/use-cases/property/get-property.use-case';

export class GetPropertyController {
  constructor(private getPropertyUseCase: GetPropertyUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const includes = request.query.includes
      ? String(request.query.includes).split(',')
      : undefined;

    const property = await this.getPropertyUseCase.execute({id, includes});

    return response.status(200).json({
      data: property,
    });
  }
}

export const getPropertyController = new GetPropertyController(
  getPropertyUseCase,
);
