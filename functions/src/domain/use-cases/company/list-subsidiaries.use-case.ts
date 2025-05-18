import {CompanyEntity} from '@/domain/entities/company/company.entity';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';

interface IListSubsidiariesRequest {
  companyId: string;
  includes?: string[];
}

export class ListSubsidiariesUseCase {
  private $companyRepository: ICompanyRepository;

  constructor(companyRepository: ICompanyRepository) {
    this.$companyRepository = companyRepository;
  }

  async execute(request: IListSubsidiariesRequest): Promise<CompanyEntity[]> {
    const company = await this.$companyRepository.findById(request.companyId);

    if (!company) {
      throw new ValidationError('Empresa não encontrada');
    }

    return this.$companyRepository.findSubsidiaries(
      request.companyId,
      request.includes,
    );
  }
}

export const listSubsidiariesUseCase = new ListSubsidiariesUseCase(
  companyPrismaRepository,
);
