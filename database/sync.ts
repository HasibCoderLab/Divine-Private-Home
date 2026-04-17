import { synchronize } from '@nozbe/watermelondb/sync'
import { database } from './models'

// Change this to your actual backend URL later
const SYNC_API_URL = 'https://your-api.com/sync'

export async function syncDatabase() {
  await synchronize({
    database,
    pullChanges: async ({ lastPulledAt, schemaVersion, migration }) => {
      const response = await fetch(`${SYNC_API_URL}/pull?lastPulledAt=${lastPulledAt || 0}`)
      if (!response.ok) {
        throw new Error('Sync pull failed')
      }

      const { changes, timestamp } = await response.json()
      return { changes, timestamp }
    },
    pushChanges: async ({ changes, lastPulledAt }) => {
      const response = await fetch(`${SYNC_API_URL}/push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ changes, lastPulledAt }),
      })
      if (!response.ok) {
        throw new Error('Sync push failed')
      }
    },
    migrationsEnabledAtVersion: 1,
  })
}
