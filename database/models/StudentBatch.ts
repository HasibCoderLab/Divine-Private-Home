import { Model } from '@nozbe/watermelondb'
import { date, readonly, relation } from '@nozbe/watermelondb/decorators'

export default class StudentBatch extends Model {
  static table = 'student_batches'

  @relation('students', 'student_id') student: any;
  @relation('batches', 'batch_id') batch: any;
  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;
}
