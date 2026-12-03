import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyFoundingDate } from '../../lib/cms/content-fixes'

// Data only: sets Site Settings → Company → Founding Date to April 2025 while it
// is still empty, for the Organization data search engines read. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyFoundingDate(payload)
    payload.logger.info(`Founding date: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Founding date was not set; enter it in Site Settings → Company instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Founding date: nothing to undo')
}
