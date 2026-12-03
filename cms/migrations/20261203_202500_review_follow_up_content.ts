import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyFollowUpFixes } from '../../lib/cms/content-fixes'

// Data only: the follow-up to the 4 December 2026 website review
// (lib/cms/content-fixes.ts → FOLLOW_UP_FIXES): AI-specific closing cards on
// KeRaeva AI, the About photo description and "Learn more" links from each blog
// article to the product pages. Only values that still match the original text
// change, and it never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyFollowUpFixes(payload)
    payload.logger.info(`Website review follow-up: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Website review follow-up failed; edit the content in the admin instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Content edits are kept: earlier versions can be restored from each page's Versions tab
  payload.logger.info('Website review follow-up: nothing to undo')
}
