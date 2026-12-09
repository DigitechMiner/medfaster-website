import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyInvestorsTitleFix } from '../../lib/cms/content-fixes'

// Data only: a clearer search title for the Investors page. Only the two known
// earlier titles are replaced. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyInvestorsTitleFix(payload)
    payload.logger.info(`Investors title: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Investors title was not updated; edit it in Pages → Investors → SEO instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Investors title: nothing to undo')
}
