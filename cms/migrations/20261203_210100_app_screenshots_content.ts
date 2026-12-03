import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyAppScreenshotFixes } from '../../lib/cms/content-fixes'

// Data only: describes the new Professionals app screenshots as sample screens and
// adds the "Shifts & Check-In" app feature card. Only original values change, so
// edits made in the admin are kept. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyAppScreenshotFixes(payload)
    payload.logger.info(`App screenshots: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'App screenshot text was not updated; edit it in Pages → Healthcare Professionals instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('App screenshots: nothing to undo')
}
