import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { updateIosLaunchPostText } from '../../lib/cms/blog-seed'

// Data only: the launch blog post now says the app is on the App Store too. Only the
// original sentence changes; edits made in the admin are kept. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await updateIosLaunchPostText(payload)
    payload.logger.info(`iOS launch post: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'iOS launch post was not updated; edit it in Blog → Posts instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('iOS launch post: nothing to undo')
}
