import {CompanyEntity} from '@/domain/entities/company/company.entity';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';

interface IUpdateCompanyRequest {
  corporateName?: string;
  fantasyName?: string;
  document?: string;
  isActive?: boolean;
}

export class UpdateCompanyUseCase {
  private $companyRepository: ICompanyRepository;

  constructor(companyRepository: ICompanyRepository) {
    this.$companyRepository = companyRepository;
  }

  async execute(
    id: string,
    request: IUpdateCompanyRequest,
  ): Promise<{
    company: CompanyEntity;
  }> {
    const company = await this.$companyRepository.findById(id);

    if (!company) {
      throw new ValidationError('Empresa não encontrada');
    }

    if (request.corporateName) {
      company.corporateName = request.corporateName;
    }

    if (request.fantasyName) {
      company.fantasyName = request.fantasyName;
    }

    if (request.document) {
      company.document = request.document;
    }

    if (request.isActive !== undefined) {
      company.isActive = request.isActive;
    }

    const updated = await this.$companyRepository.update(id, company);

    if (!updated) {
      throw new Error('Erro ao atualizar empresa no banco de dados');
    }

    return {
      company,
    };
  }
}

export const updateCompanyUseCase = new UpdateCompanyUseCase(
  companyPrismaRepository,
);
