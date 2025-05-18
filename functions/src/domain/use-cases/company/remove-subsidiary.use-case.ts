import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';

interface IRemoveSubsidiaryRequest {
  parentId: string;
  subsidiaryId: string;
}

export class RemoveSubsidiaryUseCase {
  private $companyRepository: ICompanyRepository;

  constructor(companyRepository: ICompanyRepository) {
    this.$companyRepository = companyRepository;
  }

  async execute(request: IRemoveSubsidiaryRequest): Promise<boolean> {
    const parent = await this.$companyRepository.findById(request.parentId);

    if (!parent) {
      throw new ValidationError('Empresa principal não encontrada');
    }

    const subsidiary = await this.$companyRepository.findById(
      request.subsidiaryId,
    );

    if (!subsidiary) {
      throw new ValidationError('Subsidiária não encontrada');
    }

    if (subsidiary.parentId !== request.parentId) {
      throw new ValidationError(
        'Esta empresa não é uma subsidiária da empresa principal informada',
      );
    }

    return this.$companyRepository.removeSubsidiary(
      request.parentId,
      request.subsidiaryId,
    );
  }
}

export const removeSubsidiaryUseCase = new RemoveSubsidiaryUseCase(
  companyPrismaRepository,
);
