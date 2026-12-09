import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyRutvijPhotoUpdate } from '../../lib/cms/content-fixes'

// Data only: Rutvij Patel's team photo cropped to the 4:5 profile frame (less space above the head).
// Replaces only the photos set by earlier migrations. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyRutvijPhotoUpdate(payload, '/images/team/rutvij-v3.webp')
    payload.logger.info(`Team photo crop: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Team photo was not updated; upload it in Content → Team instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Team photo crop: nothing to undo')
}
