import {CompanyEntity} from '@/domain/entities/company/company.entity';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ConflictError} from '@/infra/base/errors/base.error';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';

interface ICreateCompanyRequest {
  corporateName: string;
  fantasyName: string;
  document: string;
  isActive?: boolean;
}

export class CreateCompanyUseCase {
  private $companyRepository: ICompanyRepository;

  constructor(companyRepository: ICompanyRepository) {
    this.$companyRepository = companyRepository;
  }

  async execute(data: ICreateCompanyRequest): Promise<{
    company: CompanyEntity;
  }> {
    const existingCompanies = await this.$companyRepository.findAll({
      document: data.document,
    });

    if (existingCompanies.length > 0) {
      throw new ConflictError('Empresa já cadastrada com este documento');
    }

    const company = new CompanyEntity({
      corporateName: data.corporateName,
      fantasyName: data.fantasyName,
      document: data.document,
      isActive: data.isActive ?? true,
      isMainCompany: true,
    });

    const created = await this.$companyRepository.create(company);

    if (!created) {
      throw new Error('Erro ao criar empresa no banco de dados');
    }

    return {
      company,
    };
  }
}

export const createCompanyUseCase = new CreateCompanyUseCase(
  companyPrismaRepository,
);
