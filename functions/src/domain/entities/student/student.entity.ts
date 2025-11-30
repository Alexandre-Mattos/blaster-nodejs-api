import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {PersonEntity} from '../person/person.entity';
import {UserEntity} from '../user/user.entity';
import {CompanyEntity} from '../company/company.entity';
import {ClassEntity} from '../class/class.entity';
import {NoteEntity} from '../note/note.entity';

export interface StudentProps {
  personId: string;
  teacherId: string;
  companyId: string;
  level: string;
  progress: string;

  person?: PersonEntity;
  teacher?: UserEntity;
  company?: CompanyEntity;
  classes?: ClassEntity[];
  notes?: NoteEntity[];
}

export class StudentEntity extends SoftDeletableEntity<StudentProps> {
  personId: string;
  teacherId: string;
  companyId: string;
  level: string;
  progress: string;

  person?: PersonEntity;
  teacher?: UserEntity;
  company?: CompanyEntity;
  classes?: ClassEntity[];
  notes?: NoteEntity[];

  constructor(props: StudentProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.personId = props.personId;
    this.teacherId = props.teacherId;
    this.companyId = props.companyId;
    this.level = props.level;
    this.progress = props.progress;

    this.person = props.person;
    this.teacher = props.teacher;
    this.company = props.company;
    this.classes = props.classes;
    this.notes = props.notes;
  }
}
