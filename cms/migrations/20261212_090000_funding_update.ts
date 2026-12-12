import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { applyFundingUpdate } from '../../lib/cms/content-fixes'

// Data only: funding details from the investor pitch deck of 12 December 2026
// (CAD $500K pre-seed / bridge round now open, Series A next). Only text that
// still has its earlier value is changed. Never fails the deploy.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const done = await applyFundingUpdate(payload)
    payload.logger.info(`Funding update: ${done.length ? done.join(', ') : 'nothing to change'}`)
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Funding details were not updated; edit them in Pages → Investors and Pages → Pop-ups instead.' })
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Funding update: nothing to undo')
}
