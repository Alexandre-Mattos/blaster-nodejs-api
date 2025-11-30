import {Request, Response} from 'express';

import {createLessonSchema} from '@/infra/dtos/lesson/create-lesson.dto';
import {validateDTO} from '@/utils/validate.dto';
import {
  createLessonUseCase,
  CreateLessonUseCase,
} from '@/domain/use-cases/lesson/create-lesson.use-case';

export class CreateLessonController {
  private $createLessonUseCase: CreateLessonUseCase;

  constructor(createLessonUseCase: CreateLessonUseCase) {
    this.$createLessonUseCase = createLessonUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(createLessonSchema, request.body);

    const lesson = await this.$createLessonUseCase.execute(data);

    return response.status(201).json(lesson);
  }
}

export const createLessonController = new CreateLessonController(
  createLessonUseCase,
);
