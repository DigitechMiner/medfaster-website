import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyIosSmartFeatureFixes } from '../../lib/cms/content-fixes'

// Data only: the KeRaeva AI page's smart features now describe iOS and Android together
// (the iOS app is live). Only unchanged original text is replaced. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyIosSmartFeatureFixes(payload)
    payload.logger.info(`iOS smart features: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'iOS smart feature text was not updated; edit it in Pages → KeRaeva AI instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('iOS smart features: nothing to undo')
}
