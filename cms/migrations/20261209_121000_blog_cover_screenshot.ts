import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { updateOldAppScreenshotCovers } from '../../lib/cms/blog-seed'

// Data only: blog covers that showed the old app screens get the new app design. Only
// posts still using the original cover change. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await updateOldAppScreenshotCovers(payload)
    payload.logger.info(`Blog covers: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Blog cover was not updated; change it in Blog → Posts instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Blog covers: nothing to undo')
}
