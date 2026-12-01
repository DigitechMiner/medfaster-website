import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { LAUNCH_POSTS } from '../../content/blog/launch-posts'
import { seedLaunchPosts } from '../../lib/cms/blog-seed'

// Data only: adds the five launch blog articles (content/blog/launch-posts.ts)
// as published posts. Runs outside the migration's transaction and never fails
// the deploy; posts that already exist are skipped.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const created = await seedLaunchPosts(payload)
    payload.logger.info(`Launch blog posts added: ${created.length ? created.join(', ') : 'none (already there)'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Adding the launch blog posts failed; add them from the admin instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: 'posts', where: { slug: { in: LAUNCH_POSTS.map((post) => post.slug) } }, overrideAccess: true })
}
