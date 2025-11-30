import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';
import {UserEntity} from '../user/user.entity';
import {StudentEntity} from '../student/student.entity';
import {LessonEntity} from '../lesson/lesson.entity';
import {NoteEntity} from '../note/note.entity';
import {CompanyEntity} from '../company/company.entity';

export enum ClassStatus {
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export interface ClassProps {
  userId: string;
  studentId: string;
  lessonId: string | null;
  companyId: string;
  date: Date;
  time: string;
  status: ClassStatus;
  googleEventId?: string;

  user?: UserEntity;
  student?: StudentEntity;
  lesson?: LessonEntity | null;
  company?: CompanyEntity;
  notes?: NoteEntity[];
}

export class ClassEntity extends SoftDeletableEntity<ClassProps> {
  userId: string;
  studentId: string;
  lessonId: string | null;
  companyId: string;
  date: Date;
  time: string;
  status: ClassStatus;
  googleEventId?: string;

  user?: UserEntity;
  student?: StudentEntity;
  lesson?: LessonEntity | null;
  company?: CompanyEntity;
  notes?: NoteEntity[];

  constructor(props: ClassProps, base?: ISoftDeletableEntityProps) {
    super(props, base);

    this.userId = props.userId;
    this.studentId = props.studentId;
    this.lessonId = props.lessonId;
    this.companyId = props.companyId;
    this.date = props.date;
    this.time = props.time;
    this.status = props.status;
    this.googleEventId = props.googleEventId;

    this.user = props.user;
    this.student = props.student;
    this.lesson = props.lesson;
    this.company = props.company;
    this.notes = props.notes;
  }
}
