import {
  getClassUseCase,
  GetClassUseCase,
} from '@/domain/use-cases/class/get-class.use-case';
import {Request, Response} from 'express';

export class GetClassController {
  private $getClassUseCase: GetClassUseCase;

  constructor(getClassUseCase: GetClassUseCase) {
    this.$getClassUseCase = getClassUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    const classEntity = await this.$getClassUseCase.execute(id);

    return response.status(200).json({
      id: classEntity.id,
      userId: classEntity.userId,
      studentId: classEntity.studentId,
      lessonId: classEntity.lessonId,
      companyId: classEntity.companyId,
      date: classEntity.date,
      status: classEntity.status,
      notes: classEntity.notes,
      createdAt: classEntity.createdAt,
      updatedAt: classEntity.updatedAt,
    });
  }
}

export const getClassController = new GetClassController(getClassUseCase);
