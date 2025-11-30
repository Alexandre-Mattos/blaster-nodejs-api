import {Request, Response} from 'express';
import {
  listStudentsUseCase,
  ListStudentsUseCase,
} from '@/domain/use-cases/student/list-students.use-case';

export class ListStudentsController {
  private $listStudentsUseCase: ListStudentsUseCase;

  constructor(listStudentsUseCase: ListStudentsUseCase) {
    this.$listStudentsUseCase = listStudentsUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const page = request.query.page ? Number(request.query.page) : 1;
    const pageSize = request.query.pageSize
      ? Number(request.query.pageSize)
      : 10;

    const filters: Record<string, unknown> = {};

    const students = await this.$listStudentsUseCase.execute({
      page,
      pageSize,
      includes: [],
      filters,
    });

    return response.status(200).json(students);
  }
}

export const listStudentsController = new ListStudentsController(
  listStudentsUseCase,
);
