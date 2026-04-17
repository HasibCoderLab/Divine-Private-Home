import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators'

export default class MessageTemplate extends Model {
  static table = 'templates'

  @relation('batches', 'batch_id') batch: any;
  @field('message_type') messageType: string;
  @field('headline') headline: string;
  @field('body') body: string;
  @readonly @date('created_at') createdAt: Date;
  @readonly @date('updated_at') updatedAt: Date;
}
