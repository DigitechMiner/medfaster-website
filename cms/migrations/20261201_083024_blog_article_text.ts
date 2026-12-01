import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" ADD COLUMN "article_back_label" varchar DEFAULT 'All articles';
  ALTER TABLE "page_blog" ADD COLUMN "article_reading_time_label" varchar DEFAULT '{minutes} min read';
  ALTER TABLE "page_blog" ADD COLUMN "article_share_label" varchar DEFAULT 'Share this article';
  ALTER TABLE "page_blog" ADD COLUMN "article_copy_link_label" varchar DEFAULT 'Copy link';
  ALTER TABLE "page_blog" ADD COLUMN "article_copied_label" varchar DEFAULT 'Link copied';
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_show" boolean DEFAULT true;
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_heading" varchar DEFAULT 'Hiring Healthcare Staff?
  Let''s **Talk**';
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_body" varchar DEFAULT 'See how KeRaeva helps healthcare organizations across Canada hire faster and fill urgent shifts.';
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_primary_button_label" varchar DEFAULT 'Request a Demo';
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_primary_button_link" varchar DEFAULT '#request-demo';
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_secondary_button_label" varchar DEFAULT 'Get the App';
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_secondary_button_link" varchar DEFAULT '#get-app';
  ALTER TABLE "page_blog" ADD COLUMN "article_more_heading" varchar DEFAULT 'Keep **Reading**';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_back_label" varchar DEFAULT 'All articles';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_reading_time_label" varchar DEFAULT '{minutes} min read';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_share_label" varchar DEFAULT 'Share this article';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_copy_link_label" varchar DEFAULT 'Copy link';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_copied_label" varchar DEFAULT 'Link copied';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_show" boolean DEFAULT true;
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_heading" varchar DEFAULT 'Hiring Healthcare Staff?
  Let''s **Talk**';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_body" varchar DEFAULT 'See how KeRaeva helps healthcare organizations across Canada hire faster and fill urgent shifts.';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_primary_button_label" varchar DEFAULT 'Request a Demo';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_primary_button_link" varchar DEFAULT '#request-demo';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_secondary_button_label" varchar DEFAULT 'Get the App';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_secondary_button_link" varchar DEFAULT '#get-app';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_more_heading" varchar DEFAULT 'Keep **Reading**';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" DROP COLUMN "article_back_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_reading_time_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_share_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_copy_link_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_copied_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_show";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_heading";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_body";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_primary_button_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_primary_button_link";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_secondary_button_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_secondary_button_link";
  ALTER TABLE "page_blog" DROP COLUMN "article_more_heading";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_back_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_reading_time_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_share_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_copy_link_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_copied_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_show";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_heading";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_body";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_primary_button_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_primary_button_link";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_secondary_button_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_secondary_button_link";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_more_heading";`)
}
