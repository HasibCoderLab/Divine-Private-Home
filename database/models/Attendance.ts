import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, relation } from '@nozbe/watermelondb/decorators';

export default class Attendance extends Model {
  static table = 'attendances'

  @relation('sessions', 'session_id') session: any;
  @relation('students', 'student_id') student: any;
  @field('status') status: string; // present, absent, late
  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;
}
