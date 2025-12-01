import {PropertyEntity} from './property.entity';
import {BaseEntity, IBaseEntityProps} from '../base/base.entity';

export interface PropertyImageProps {
  propertyId: string;
  imageUrl: string | null;
  caption?: string;
  order: number;
  isMain: boolean;
  publicUrl: string | null;

  property?: PropertyEntity;
}

export class PropertyImageEntity extends BaseEntity<PropertyImageProps> {
  propertyId: string;
  imageUrl: string | null;
  caption?: string;
  order: number;
  isMain: boolean;
  publicUrl: string | null;

  property?: PropertyEntity;

  constructor(props: PropertyImageProps, base?: IBaseEntityProps) {
    super(props, base);

    this.propertyId = props.propertyId;
    this.imageUrl = props.imageUrl;
    this.caption = props.caption;
    this.order = props.order;
    this.isMain = props.isMain;
    this.publicUrl = props.publicUrl;

    this.property = props.property;
  }

  public static storagePath(propertyId: string, id: string): string {
    return `application/property/${propertyId}/images/${id}`;
  }

  public getStoratePath(): string {
    return PropertyImageEntity.storagePath(this.propertyId, this.id);
  }
}
