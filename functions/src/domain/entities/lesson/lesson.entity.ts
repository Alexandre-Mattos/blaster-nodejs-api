import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {UserEntity} from '../user/user.entity';
import {CompanyEntity} from '../company/company.entity';
import {ClassEntity} from '../class/class.entity';

export interface LessonProps {
  userId: string;
  studentId: string;
  companyId: string;
  title: string;
  description: string;
  level: string;
  materials: string[];
  lastUsed: Date | null;

  user?: UserEntity;
  company?: CompanyEntity;
  classes?: ClassEntity[];
}

export class LessonEntity extends SoftDeletableEntity<LessonProps> {
  userId: string;
  companyId: string;
  title: string;
  description: string;
  level: string;
  materials: string[];
  studentId: string;
  lastUsed: Date | null;

  user?: UserEntity;
  company?: CompanyEntity;
  classes?: ClassEntity[];

  constructor(props: LessonProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.userId = props.userId;
    this.companyId = props.companyId;
    this.studentId = props.studentId;
    this.title = props.title;
    this.description = props.description;
    this.level = props.level;
    this.materials = props.materials ?? [];
    this.lastUsed = props.lastUsed;

    this.user = props.user;
    this.company = props.company;
    this.classes = props.classes;
  }
}
