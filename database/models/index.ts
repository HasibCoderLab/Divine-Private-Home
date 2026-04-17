import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'

import { schema } from '../schema'

import Batch from './Batch'
import Student from './Student'
import StudentBatch from './StudentBatch'
import Session from './Session'
import Attendance from './Attendance'
import Mark from './Mark'
import MessageTemplate from './MessageTemplate'

const adapter = new SQLiteAdapter({
  schema,
  jsi: false, // Set to true if using custom dev client, false for Expo Go support (fallback)
  onSetUpError: error => {
    console.error("Database failed to load:", error)
  }
})

export const database = new Database({
  adapter,
  modelClasses: [
    Batch,
    Student,
    StudentBatch,
    Session,
    Attendance,
    Mark,
    MessageTemplate,
  ],
})
