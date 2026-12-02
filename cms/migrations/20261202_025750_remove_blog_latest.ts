import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" DROP COLUMN "latest_show";
  ALTER TABLE "page_blog" DROP COLUMN "latest_heading";
  ALTER TABLE "page_blog" DROP COLUMN "latest_body";
  ALTER TABLE "page_blog" DROP COLUMN "latest_button_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_latest_show";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_latest_heading";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_latest_body";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_latest_button_label";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" ADD COLUMN "latest_show" boolean DEFAULT true;
  ALTER TABLE "page_blog" ADD COLUMN "latest_heading" varchar DEFAULT 'Latest writings';
  ALTER TABLE "page_blog" ADD COLUMN "latest_body" varchar DEFAULT 'The latest news, technologies, and resources from our team.';
  ALTER TABLE "page_blog" ADD COLUMN "latest_button_label" varchar DEFAULT 'View all posts';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_latest_show" boolean DEFAULT true;
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_latest_heading" varchar DEFAULT 'Latest writings';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_latest_body" varchar DEFAULT 'The latest news, technologies, and resources from our team.';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_latest_button_label" varchar DEFAULT 'View all posts';`)
}
