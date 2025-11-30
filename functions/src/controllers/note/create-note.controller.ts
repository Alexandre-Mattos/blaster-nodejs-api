import {Request, Response} from 'express';

import {createNoteSchema} from '@/infra/dtos/note/create-note.dto';
import {validateDTO} from '@/utils/validate.dto';
import {
  createNoteUseCase,
  CreateNoteUseCase,
} from '@/domain/use-cases/note/create-note.use-case';

export class CreateNoteController {
  private $createNoteUseCase: CreateNoteUseCase;

  constructor(createNoteUseCase: CreateNoteUseCase) {
    this.$createNoteUseCase = createNoteUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(createNoteSchema, request.body);

    const note = await this.$createNoteUseCase.execute(data);

    return response.status(201).json(note);
  }
}

export const createNoteController = new CreateNoteController(createNoteUseCase);
