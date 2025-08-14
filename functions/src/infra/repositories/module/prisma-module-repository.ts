import {ModuleEntity} from '@/domain/entities/module/module.entity';
import {IModuleRepository} from '@/domain/repositories/module/module-repository.interface';
import {ModulePrismaMapper} from '@/infra/database/prisma/mapper/prisma-module.mapper';
import {PrismaService} from '@/infra/database/prisma/prisma.service';

export class PrismaModuleRepository implements IModuleRepository {
  constructor(private prismaService: PrismaService) {}

  async findByName(name: string): Promise<ModuleEntity | null> {
    const module = await this.prismaService.module.findUnique({
      where: {name},
    });

    if (!module) {
      return null;
    }

    return ModulePrismaMapper.toDomain(module);
  }

  async findById(id: string): Promise<ModuleEntity | null> {
    const module = await this.prismaService.module.findUnique({
      where: {id},
    });

    if (!module) {
      return null;
    }

    return ModulePrismaMapper.toDomain(module);
  }

  async create(module: ModuleEntity): Promise<boolean> {
    const createdModule = await this.prismaService.module.create({
      data: {
        id: module.id,
        name: module.name,
        description: module.description,
        createdAt: module.createdAt,
        updatedAt: module.updatedAt,
      },
    });

    return !!createdModule;
  }

  async update(id: string, module: ModuleEntity): Promise<boolean> {
    const updatedModule = await this.prismaService.module.update({
      where: {id},
      data: {
        name: module.name,
        description: module.description,
        updatedAt: new Date(),
      },
    });

    return !!updatedModule;
  }

  async delete(id: string): Promise<boolean> {
    const deletedModule = await this.prismaService.module.update({
      where: {id},
      data: {
        deletedAt: new Date(),
      },
    });

    return !!deletedModule;
  }

  async findAll(): Promise<ModuleEntity[]> {
    const modules = await this.prismaService.module.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: {
        name: 'asc',
      },
    });

    return modules.map(module => ModulePrismaMapper.toDomain(module));
  }
}

export const moduleRepository = new PrismaModuleRepository(
  PrismaService.getInstance(),
);
