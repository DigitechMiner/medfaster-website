import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" ADD COLUMN "article_on_this_page_label" varchar DEFAULT 'On this page';
  ALTER TABLE "page_blog" ADD COLUMN "article_topics_label" varchar DEFAULT 'Topics';
  ALTER TABLE "page_blog" ADD COLUMN "article_about_author_label" varchar DEFAULT 'About the author';
  ALTER TABLE "page_blog" ADD COLUMN "article_author_bio" varchar DEFAULT 'KeRaeva is an AI-powered healthcare workforce platform connecting healthcare organizations and professionals across Canada.';
  ALTER TABLE "page_blog" ADD COLUMN "article_previous_label" varchar DEFAULT 'Previous article';
  ALTER TABLE "page_blog" ADD COLUMN "article_next_label" varchar DEFAULT 'Next article';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_on_this_page_label" varchar DEFAULT 'On this page';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_topics_label" varchar DEFAULT 'Topics';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_about_author_label" varchar DEFAULT 'About the author';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_author_bio" varchar DEFAULT 'KeRaeva is an AI-powered healthcare workforce platform connecting healthcare organizations and professionals across Canada.';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_previous_label" varchar DEFAULT 'Previous article';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_next_label" varchar DEFAULT 'Next article';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" DROP COLUMN "article_on_this_page_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_topics_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_about_author_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_author_bio";
  ALTER TABLE "page_blog" DROP COLUMN "article_previous_label";
  ALTER TABLE "page_blog" DROP COLUMN "article_next_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_on_this_page_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_topics_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_about_author_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_author_bio";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_previous_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_next_label";`)
}
