import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyDirectorBios } from '../../lib/cms/content-fixes'

// Data only: short role-based bios for the two directors (shown on the About page).
// Only empty bios are filled. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyDirectorBios(payload)
    payload.logger.info(`Director bios: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Director bios were not added; write them in Content → Team instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Director bios: nothing to undo')
}
