import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ADD COLUMN "apps_candidate_web_url" varchar DEFAULT 'https://candidate.keraeva.com';
  ALTER TABLE "site_settings" ADD COLUMN "apps_candidate_web_label" varchar DEFAULT 'Use it on the web';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_apps_candidate_web_url" varchar DEFAULT 'https://candidate.keraeva.com';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_apps_candidate_web_label" varchar DEFAULT 'Use it on the web';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP COLUMN "apps_candidate_web_url";
  ALTER TABLE "site_settings" DROP COLUMN "apps_candidate_web_label";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_apps_candidate_web_url";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_apps_candidate_web_label";`)
}
