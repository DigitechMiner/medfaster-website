import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { SERIES_SLUGS, seedBlogSeries } from '../../lib/cms/blog-series-seed'

// Data only: adds the 30-article blog series (content/blog/december-posts.ts)
// as scheduled posts, one a day at 9:00 a.m. Toronto time from Dec 3, 2026.
// Never fails the deploy; posts that already exist are skipped.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const created = await seedBlogSeries(payload)
    payload.logger.info(`Scheduled blog series added: ${created.length} posts`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Adding the scheduled blog series failed; the posts can be added from the admin instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: 'posts', where: { slug: { in: SERIES_SLUGS } }, overrideAccess: true })
}
