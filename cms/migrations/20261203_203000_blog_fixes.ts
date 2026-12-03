import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyBlogFixes } from '../../lib/cms/content-fixes'

// Data only: adds any missing built-in blog article (on a brand-new database the
// earlier seed migrations run before the newer post fields exist), then fills short
// SEO titles and "Learn more" links on all built-in articles, including the
// scheduled series. Only empty fields change; it never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyBlogFixes(payload)
    payload.logger.info(`Blog fixes: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Blog fixes failed; edit the posts in the admin instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Blog fixes: nothing to undo')
}
