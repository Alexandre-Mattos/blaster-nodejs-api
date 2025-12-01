export interface CreateCompanyAmenityDto {
  name: string;
  description?: string;
  category?: string;
  icon?: string;
}

export interface UpdateCompanyAmenityDto {
  name?: string;
  description?: string;
  category?: string;
  icon?: string;
  isActive?: boolean;
}

export interface CompanyAmenityResponseDto {
  id: string;
  companyId: string;
  name: string;
  description?: string;
  category?: string;
  icon?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CompanyAmenityListDto {
  amenities: CompanyAmenityResponseDto[];
  total: number;
}
