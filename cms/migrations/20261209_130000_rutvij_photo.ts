import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyRutvijPhotoUpdate } from '../../lib/cms/content-fixes'

// Data only: Rutvij Patel's team photo, reframed to match the other director's photo.
// Only replaces the original photo. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyRutvijPhotoUpdate(payload)
    payload.logger.info(`Team photo: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Team photo was not updated; upload it in Content → Team instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Team photo: nothing to undo')
}
