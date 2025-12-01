import {ModuleEntity} from '@/domain/entities/module/module.entity';

export interface IModuleRepository {
  findByName(name: string): Promise<ModuleEntity | null>;
  findById(id: string): Promise<ModuleEntity | null>;
  create(module: ModuleEntity): Promise<boolean>;
  update(id: string, module: ModuleEntity): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  findAll(): Promise<ModuleEntity[]>;
}
