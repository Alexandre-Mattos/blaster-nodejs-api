import {NoteEntity} from '@/domain/entities/note/note.entity';
import {
  INoteFilter,
  INoteRepository,
} from '@/domain/repositories/note/note-repository.interface';
import {NotePrismaMapper} from '@/infra/database/prisma/mapper/prisma-note.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaNoteRepository implements INoteRepository {
  private noteRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.noteRelations = this.prismaService.getModelRelations('note');
  }

  private buildFilter(filters: INoteFilter): Prisma.NoteWhereInput {
    const prismaFilters: Prisma.NoteWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.userId) {
      prismaFilters.userId = filters.userId;
    }

    if (filters.classId) {
      prismaFilters.classId = filters.classId;
    }

    if (filters.studentId) {
      prismaFilters.studentId = filters.studentId;
    }

    if (filters.companyId) {
      prismaFilters.companyId = filters.companyId;
    }

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.noteRelations,
  ): Prisma.NoteFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('note', includes);
  }

  async findById(id: string, includes?: string[]): Promise<NoteEntity | null> {
    const note = await this.prismaService.note.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!note) {
      return null;
    }

    return NotePrismaMapper.toDomain(note);
  }

  async findAll(
    filters?: INoteFilter,
    includes?: string[],
  ): Promise<NoteEntity[]> {
    const prismaArgs: Prisma.NoteFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const notes = await this.prismaService.note.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return notes.map(note => NotePrismaMapper.toDomain(note));
  }

  async create(note: NoteEntity): Promise<boolean> {
    const createdNote = await this.prismaService.note.create({
      data: {
        id: note.id,
        ...NotePrismaMapper.toPrisma(note),
      },
    });

    return !!createdNote;
  }

  async update(id: string, note: NoteEntity): Promise<boolean> {
    const updateProps = NotePrismaMapper.toPrisma(note);

    const updatedNote = await this.prismaService.note.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedNote;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.note.update({
        where: {id},
        data: {
          deletedAt: new Date(),
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async restore(id: string): Promise<boolean> {
    try {
      await this.prismaService.note.update({
        where: {id},
        data: {
          deletedAt: null,
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}

export const notePrismaRepository = new PrismaNoteRepository(prismaService);
