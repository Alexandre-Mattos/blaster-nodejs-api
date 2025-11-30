import {Request, Response} from 'express';

import {listClassesSchema} from '@/infra/dtos/class/list-classes.dto';
import {validateDTO} from '@/utils/validate.dto';
import {
  listClassesUseCase,
  ListClassesUseCase,
} from '@/domain/use-cases/class/list-classes.use-case';

export class ListClassesController {
  private $listClassesUseCase: ListClassesUseCase;

  constructor(listClassesUseCase: ListClassesUseCase) {
    this.$listClassesUseCase = listClassesUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const filter = validateDTO(listClassesSchema, request.query);

    const result = await this.$listClassesUseCase.execute({
      filter,
    });

    return response.status(200).json(result);
  }
}

export const listClassesController = new ListClassesController(
  listClassesUseCase,
);
