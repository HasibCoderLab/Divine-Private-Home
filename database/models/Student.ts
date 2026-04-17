import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, children } from '@nozbe/watermelondb/decorators'

export default class Student extends Model {
  static table = 'students'

  @field('name') name: string;
  @field('phone_number') phoneNumber: string;
  @field('parent_phone') parentPhone: string;
  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;

  @children('student_batches') studentBatches: any;
  @children('attendances') attendances: any;
  @children('marks') marks: any;
}
