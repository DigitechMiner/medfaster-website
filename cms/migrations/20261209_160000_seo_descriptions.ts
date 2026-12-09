import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applySeoDescriptionFixes } from '../../lib/cms/content-fixes'

// Data only: shorter search descriptions for the home and Healthcare Organizations
// pages and four blog posts, so search results show them in full. Only unchanged
// original text is replaced. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applySeoDescriptionFixes(payload)
    payload.logger.info(`SEO descriptions: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'SEO descriptions were not updated; edit them in the admin panel instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('SEO descriptions: nothing to undo')
}
