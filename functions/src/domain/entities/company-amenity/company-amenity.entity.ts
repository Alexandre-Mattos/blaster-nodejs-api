import {
  type ISoftDeletableEntityProps,
  SoftDeletableEntity,
} from '../base/soft-deletable.entity';

export interface CompanyAmenityProps {
  companyId: string;
  name: string;
  description: string | null;
  category: string | null;
  icon: string | null;
  isActive: boolean;
}

export class CompanyAmenityEntity extends SoftDeletableEntity<CompanyAmenityProps> {
  declare companyId: string;
  declare name: string;
  declare description: string | null;
  declare category: string | null;
  declare icon: string | null;
  declare isActive: boolean;

  constructor(
    properties: CompanyAmenityProps,
    base?: ISoftDeletableEntityProps,
  ) {
    super(properties, base);
  }

  public static create(props: CompanyAmenityProps): CompanyAmenityEntity {
    return new CompanyAmenityEntity(props);
  }

  public isActiveAmenity(): boolean {
    return this.isActive && !this.isDeleted();
  }

  public hasCategory(): boolean {
    return !!this.category;
  }

  public hasIcon(): boolean {
    return !!this.icon;
  }

  public getDisplayName(): string {
    return this.icon ? `${this.icon} ${this.name}` : this.name;
  }

  public isInCategory(category: string): boolean {
    return this.category?.toLowerCase() === category.toLowerCase();
  }
}
