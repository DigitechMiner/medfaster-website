import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_professionals" ALTER COLUMN "hero_app_image_alt" SET DEFAULT 'Sample KeRaeva job detail screen for a Registered Nurse role';
  ALTER TABLE "page_professionals" ALTER COLUMN "app_download_screenshot_alt" SET DEFAULT 'Sample KeRaeva MyWork screen listing active jobs';
  ALTER TABLE "_page_professionals_v" ALTER COLUMN "version_hero_app_image_alt" SET DEFAULT 'Sample KeRaeva job detail screen for a Registered Nurse role';
  ALTER TABLE "_page_professionals_v" ALTER COLUMN "version_app_download_screenshot_alt" SET DEFAULT 'Sample KeRaeva MyWork screen listing active jobs';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_professionals" ALTER COLUMN "hero_app_image_alt" SET DEFAULT 'KeRaeva app interface';
  ALTER TABLE "page_professionals" ALTER COLUMN "app_download_screenshot_alt" SET DEFAULT 'Mobile app showing job search interface';
  ALTER TABLE "_page_professionals_v" ALTER COLUMN "version_hero_app_image_alt" SET DEFAULT 'KeRaeva app interface';
  ALTER TABLE "_page_professionals_v" ALTER COLUMN "version_app_download_screenshot_alt" SET DEFAULT 'Mobile app showing job search interface';`)
}
