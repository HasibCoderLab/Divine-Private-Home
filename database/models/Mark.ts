import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators'

export default class Mark extends Model {
  static table = 'marks'

  @relation('sessions', 'session_id') session: any;
  @relation('students', 'student_id') student: any;
  @field('score') score: Date;
  @field('max_score') maxScore: Date;
  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;
}
