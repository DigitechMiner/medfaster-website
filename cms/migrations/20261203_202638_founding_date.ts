import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "company_founding_date" SET DEFAULT '2025-04';
  ALTER TABLE "_site_settings_v" ALTER COLUMN "version_company_founding_date" SET DEFAULT '2025-04';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "company_founding_date" SET DEFAULT '';
  ALTER TABLE "_site_settings_v" ALTER COLUMN "version_company_founding_date" SET DEFAULT '';`)
}
