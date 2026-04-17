import { Model } from '@nozbe/watermelondb';
import { children, date, field, readonly } from '@nozbe/watermelondb/decorators';

export default class Batch extends Model {
  static table = 'batches'

  @field('name') name: string;
  @field('subject') subject: string;
  @field('is_active') isActive: boolean;
  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;

  @children('sessions') sessions: any;
  @children('student_batches') studentBatches: any;
}
