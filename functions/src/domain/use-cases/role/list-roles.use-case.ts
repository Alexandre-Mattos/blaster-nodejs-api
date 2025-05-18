import {RoleEntity} from '@/domain/entities/role/role.entity';
import {
  IRoleFilter,
  IRoleRepository,
} from '@/domain/repositories/role/role-repository.interface';
import {rolePrismaRepository} from '@/infra/repositories/role/prisma-role-repository';

interface IListRolesRequest {
  filters?: IRoleFilter;
  includes?: string[];
}

export class ListRolesUseCase {
  private $roleRepository: IRoleRepository;

  constructor(roleRepository: IRoleRepository) {
    this.$roleRepository = roleRepository;
  }

  async execute(request: IListRolesRequest = {}): Promise<RoleEntity[]> {
    return this.$roleRepository.findAll(request.filters, request.includes);
  }
}

export const listRolesUseCase = new ListRolesUseCase(rolePrismaRepository);
