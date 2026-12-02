import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" ADD COLUMN "list_featured_label" varchar DEFAULT 'Featured';
  ALTER TABLE "page_blog" ADD COLUMN "list_all_topics_label" varchar DEFAULT 'All topics';
  ALTER TABLE "page_blog" ADD COLUMN "list_search_placeholder" varchar DEFAULT 'Search articles';
  ALTER TABLE "page_blog" ADD COLUMN "list_read_label" varchar DEFAULT 'Read article';
  ALTER TABLE "page_blog" ADD COLUMN "list_load_more_label" varchar DEFAULT 'Load more articles';
  ALTER TABLE "page_blog" ADD COLUMN "list_showing_label" varchar DEFAULT 'Showing {shown} of {total} articles';
  ALTER TABLE "page_blog" ADD COLUMN "list_no_results" varchar DEFAULT 'No articles match that search. Try another word or topic.';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_list_featured_label" varchar DEFAULT 'Featured';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_list_all_topics_label" varchar DEFAULT 'All topics';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_list_search_placeholder" varchar DEFAULT 'Search articles';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_list_read_label" varchar DEFAULT 'Read article';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_list_load_more_label" varchar DEFAULT 'Load more articles';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_list_showing_label" varchar DEFAULT 'Showing {shown} of {total} articles';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_list_no_results" varchar DEFAULT 'No articles match that search. Try another word or topic.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_blog" DROP COLUMN "list_featured_label";
  ALTER TABLE "page_blog" DROP COLUMN "list_all_topics_label";
  ALTER TABLE "page_blog" DROP COLUMN "list_search_placeholder";
  ALTER TABLE "page_blog" DROP COLUMN "list_read_label";
  ALTER TABLE "page_blog" DROP COLUMN "list_load_more_label";
  ALTER TABLE "page_blog" DROP COLUMN "list_showing_label";
  ALTER TABLE "page_blog" DROP COLUMN "list_no_results";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_list_featured_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_list_all_topics_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_list_search_placeholder";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_list_read_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_list_load_more_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_list_showing_label";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_list_no_results";`)
}
