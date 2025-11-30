import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {UserEntity} from '../user/user.entity';
import {ClassEntity} from '../class/class.entity';
import {StudentEntity} from '../student/student.entity';
import {CompanyEntity} from '../company/company.entity';

export interface NoteProps {
  userId: string;
  classId: string;
  studentId: string;
  companyId: string;
  content: string;

  user?: UserEntity;
  class?: ClassEntity;
  student?: StudentEntity;
  company?: CompanyEntity;
}

export class NoteEntity extends SoftDeletableEntity<NoteProps> {
  userId: string;
  classId: string;
  studentId: string;
  companyId: string;
  content: string;

  user?: UserEntity;
  class?: ClassEntity;
  student?: StudentEntity;
  company?: CompanyEntity;

  constructor(props: NoteProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.userId = props.userId;
    this.classId = props.classId;
    this.studentId = props.studentId;
    this.companyId = props.companyId;
    this.content = props.content;

    this.user = props.user;
    this.class = props.class;
    this.student = props.student;
    this.company = props.company;
  }
}
