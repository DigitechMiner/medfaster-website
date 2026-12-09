import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyAboutPurposeFixes } from '../../lib/cms/content-fixes'

// Data only: fuller mission and vision text on the About page, and the section's
// CTA now goes to Careers. Only unchanged original text is replaced. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyAboutPurposeFixes(payload)
    payload.logger.info(`About mission and vision: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'About mission and vision were not updated; edit them in Pages → About instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('About mission and vision: nothing to undo')
}
