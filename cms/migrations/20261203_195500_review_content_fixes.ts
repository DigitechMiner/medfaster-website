import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyReviewFixes } from '../../lib/cms/content-fixes'

// Data only: applies the content fixes from the 4 December 2026 website review
// (lib/cms/content-fixes.ts): icons, page titles and descriptions, iOS wording,
// the log-in menu, the pricing address, the Series A pop-up pages, blog SEO titles
// and hiding the sample testimonials. Only values that still match the original
// text change, and it never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyReviewFixes(payload)
    payload.logger.info(`Website review fixes: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Website review fixes failed; edit the content in the admin instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Content edits are kept: earlier versions can be restored from each page's Versions tab
  payload.logger.info('Website review fixes: nothing to undo')
}
