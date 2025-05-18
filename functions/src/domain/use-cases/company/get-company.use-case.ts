import {CompanyEntity} from '@/domain/entities/company/company.entity';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';

interface IGetCompanyRequest {
  id?: string;
  corporateName?: string;
  fantasyName?: string;
  document?: string;
  isActive?: boolean;
  includes?: string[];
}

export class GetCompanyUseCase {
  private $companyRepository: ICompanyRepository;

  constructor(companyRepository: ICompanyRepository) {
    this.$companyRepository = companyRepository;
  }

  async execute(request: IGetCompanyRequest): Promise<CompanyEntity | null> {
    if (request.id) {
      return this.$companyRepository.findById(request.id, request.includes);
    }

    const companies = await this.$companyRepository.findAll(
      {
        corporateName: request.corporateName,
        fantasyName: request.fantasyName,
        document: request.document,
        isActive: request.isActive,
      },
      request.includes,
    );

    return companies.length > 0 ? companies[0] : null;
  }
}
