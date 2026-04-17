import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, relation, children } from '@nozbe/watermelondb/decorators'

export default class Session extends Model {
  static table = 'sessions'

  @relation('batches', 'batch_id') batch: any;
  @date('date') date: Date;
  @field('topic') topic: string;
  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;

  @children('attendances') attendances: any;
  @children('marks') marks: any;
}
