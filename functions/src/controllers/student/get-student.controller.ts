import {Request, Response} from 'express';
import {
  getStudentUseCase,
  GetStudentUseCase,
} from '@/domain/use-cases/student/get-student.use-case';

export class GetStudentController {
  private $getStudentUseCase: GetStudentUseCase;

  constructor(getStudentUseCase: GetStudentUseCase) {
    this.$getStudentUseCase = getStudentUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    const student = await this.$getStudentUseCase.execute({id, includes: []});

    return response.status(200).json(student);
  }
}

export const getStudentController = new GetStudentController(getStudentUseCase);
