import {Request, Response} from 'express';
import {
  ListPropertiesUseCase,
  listPropertiesUseCase,
} from '@/domain/use-cases/property/list-properties.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {PropertyFilterDTO} from '@/dtos/property.dto';

export class ListPropertiesController {
  constructor(private listPropertiesUseCase: ListPropertiesUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const filters = validateDTO(PropertyFilterDTO, request.query);
    const includes = request.query.includes
      ? String(request.query.includes).split(',')
      : undefined;

    const properties = await this.listPropertiesUseCase.execute({
      filters,
      includes,
    });

    return response.status(200).json({
      data: properties,
    });
  }
}

export const listPropertiesController = new ListPropertiesController(
  listPropertiesUseCase,
);
