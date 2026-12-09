import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyIosLaunchFixes } from '../../lib/cms/content-fixes'

// Data only: the iOS app is live. Sets the App Store link in Site Settings (only while
// empty) and replaces the original "iOS coming soon" wording. Edits made in the admin
// are kept. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyIosLaunchFixes(payload)
    payload.logger.info(`iOS launch: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'iOS launch content was not updated; set the App Store link in Settings → Site Settings instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('iOS launch: nothing to undo')
}
