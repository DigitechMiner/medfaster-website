import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyRecruiterScreenshotFixes } from '../../lib/cms/content-fixes'

// Data only: the Healthcare Organizations dashboard feature cards and image
// descriptions now match the new recruiter platform screenshots. Only unchanged
// original text is replaced. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyRecruiterScreenshotFixes(payload)
    payload.logger.info(`Recruiter screenshots copy: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Recruiter screenshot copy was not updated; edit it in Pages → Healthcare Organizations instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Recruiter screenshots copy: nothing to undo')
}
