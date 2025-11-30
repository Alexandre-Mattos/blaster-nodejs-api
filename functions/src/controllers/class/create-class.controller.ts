import {Request, Response} from 'express';

import {createClassSchema} from '@/infra/dtos/class/create-class.dto';
import {validateDTO} from '@/utils/validate.dto';
import {
  createClassUseCase,
  CreateClassUseCase,
} from '@/domain/use-cases/class/create-class.use-case';

export class CreateClassController {
  private $createClassUseCase: CreateClassUseCase;

  constructor(createClassUseCase: CreateClassUseCase) {
    this.$createClassUseCase = createClassUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(createClassSchema, request.body);

    const classEntity = await this.$createClassUseCase.execute(data);

    const classResponse = {
      id: classEntity.id,
      userId: classEntity.userId,
      studentId: classEntity.studentId,
      lessonId: classEntity.lessonId,
      companyId: classEntity.companyId,
      date: classEntity.date,
      status: classEntity.status,
      createdAt: classEntity.createdAt,
      message: 'Aula criada com sucesso',
    };

    return response.status(201).json(classResponse);
  }
}

export const createClassController = new CreateClassController(
  createClassUseCase,
);
