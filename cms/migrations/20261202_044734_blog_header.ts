import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" ADD COLUMN "page_header_eyebrow" varchar DEFAULT 'KeRaeva Insights';
  ALTER TABLE "page_blog" ADD COLUMN "page_header_intro" varchar DEFAULT 'Practical guides and insights on healthcare hiring, urgent staffing and building a healthcare career in Canada.';
  ALTER TABLE "page_blog" ADD COLUMN "page_header_articles_label" varchar DEFAULT '{count} articles';
  ALTER TABLE "page_blog" ADD COLUMN "page_header_topics_count_label" varchar DEFAULT '{count} topics';
  ALTER TABLE "page_blog" ADD COLUMN "page_header_updated_label" varchar DEFAULT 'Updated {date}';
  ALTER TABLE "page_blog" ADD COLUMN "page_header_topics_heading" varchar DEFAULT 'Explore by topic';
  ALTER TABLE "page_blog" ADD COLUMN "page_header_browse_label" varchar DEFAULT 'Browse all articles';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_page_header_eyebrow" varchar DEFAULT 'KeRaeva Insights';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_page_header_intro" varchar DEFAULT 'Practical guides and insights on healthcare hiring, urgent staffing and building a healthcare career in Canada.';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_page_header_articles_label" varchar DEFAULT '{count} articles';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_page_header_topics_count_label" varchar DEFAULT '{count} topics';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_page_header_updated_label" varchar DEFAULT 'Updated {date}';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_page_header_topics_heading" varchar DEFAULT 'Explore by topic';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_page_header_browse_label" varchar DEFAULT 'Browse all articles';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" DROP COLUMN "page_header_eyebrow";
  ALTER TABLE "page_blog" DROP COLUMN "page_header_intro";
  ALTER TABLE "page_blog" DROP COLUMN "page_header_articles_label";
  ALTER TABLE "page_blog" DROP COLUMN "page_header_topics_count_label";
  ALTER TABLE "page_blog" DROP COLUMN "page_header_updated_label";
  ALTER TABLE "page_blog" DROP COLUMN "page_header_topics_heading";
  ALTER TABLE "page_blog" DROP COLUMN "page_header_browse_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_page_header_eyebrow";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_page_header_intro";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_page_header_articles_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_page_header_topics_count_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_page_header_updated_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_page_header_topics_heading";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_page_header_browse_label";`)
}
