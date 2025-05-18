import {CompanyEntity} from '@/domain/entities/company/company.entity';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';

interface IAddSubsidiaryRequest {
  parentId: string; // ID da empresa principal (matriz)
  subsidiary: {
    corporateName: string;
    fantasyName: string;
    document: string;
    isActive?: boolean;
  };
}

export class AddSubsidiaryUseCase {
  private $companyRepository: ICompanyRepository;

  constructor(companyRepository: ICompanyRepository) {
    this.$companyRepository = companyRepository;
  }

  async execute(request: IAddSubsidiaryRequest): Promise<boolean> {
    const [parent, subsidiaryByDocument] = await Promise.all([
      this.$companyRepository.findById(request.parentId),
      this.$companyRepository.findByDocument(request.subsidiary.document),
    ]);

    if (!parent) {
      throw new ValidationError('Empresa principal não encontrada');
    }

    if (subsidiaryByDocument) {
      throw new ValidationError('Empresa com este CNPJ já é uma subsidiária');
    }

    const subsidiary = new CompanyEntity({
      ...request.subsidiary,
      isMainCompany: false,
      isActive: request.subsidiary.isActive ?? true,
      parentId: parent.id,
    });

    return this.$companyRepository.addSubsidiary(
      request.parentId,
      subsidiary.id,
    );
  }
}

export const addSubsidiaryUseCase = new AddSubsidiaryUseCase(
  companyPrismaRepository,
);
