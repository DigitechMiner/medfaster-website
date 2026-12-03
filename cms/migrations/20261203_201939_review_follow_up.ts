import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "a_1nloeue" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT '',
  	"logo_image_id" integer,
  	"link" varchar DEFAULT ''
  );
  
  CREATE TABLE "_a_1nloeue_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT '',
  	"logo_image_id" integer,
  	"link" varchar DEFAULT '',
  	"_uuid" varchar
  );
  
  ALTER TABLE "page_about" ALTER COLUMN "hero_image_alt" SET DEFAULT 'A KeRaeva team member working at a computer in a bright office';
  ALTER TABLE "_page_about_v" ALTER COLUMN "version_hero_image_alt" SET DEFAULT 'A KeRaeva team member working at a computer in a bright office';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "closing_ctas_professionals_heading" SET DEFAULT 'Interview Once, Get Matched';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "closing_ctas_professionals_body" SET DEFAULT 'Create your free profile in the KeRaeva app, complete your AI interview and see jobs and urgent shifts matched to your skills and availability.';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "closing_ctas_organizations_heading" SET DEFAULT 'See AI Scorecards in Action';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "closing_ctas_organizations_body" SET DEFAULT 'Book a demo to see AI-matched candidates, interview scorecards and urgent dispatch in the KeRaeva recruiter platform.';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_closing_ctas_professionals_heading" SET DEFAULT 'Interview Once, Get Matched';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_closing_ctas_professionals_body" SET DEFAULT 'Create your free profile in the KeRaeva app, complete your AI interview and see jobs and urgent shifts matched to your skills and availability.';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_closing_ctas_organizations_heading" SET DEFAULT 'See AI Scorecards in Action';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_closing_ctas_organizations_body" SET DEFAULT 'Book a demo to see AI-matched candidates, interview scorecards and urgent dispatch in the KeRaeva recruiter platform.';
  ALTER TABLE "posts" ADD COLUMN "author_title" varchar;
  ALTER TABLE "posts" ADD COLUMN "author_profile_url" varchar;
  ALTER TABLE "posts" ADD COLUMN "author_bio" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_author_title" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_author_profile_url" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_author_bio" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "company_founding_date" varchar DEFAULT '';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_company_founding_date" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "partners_show" boolean DEFAULT true;
  ALTER TABLE "page_organizations" ADD COLUMN "partners_heading" varchar DEFAULT 'Trusted by healthcare teams across Canada';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_partners_show" boolean DEFAULT true;
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_partners_heading" varchar DEFAULT 'Trusted by healthcare teams across Canada';
  ALTER TABLE "page_careers" ADD COLUMN "career_cta_image_alt" varchar DEFAULT 'A smiling professional waving hello';
  ALTER TABLE "_page_careers_v" ADD COLUMN "version_career_cta_image_alt" varchar DEFAULT 'A smiling professional waving hello';
  ALTER TABLE "a_1nloeue" ADD CONSTRAINT "a_1nloeue_logo_image_id_media_id_fk" FOREIGN KEY ("logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "a_1nloeue" ADD CONSTRAINT "a_1nloeue_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_organizations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1nloeue_v" ADD CONSTRAINT "_a_1nloeue_v_logo_image_id_media_id_fk" FOREIGN KEY ("logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_a_1nloeue_v" ADD CONSTRAINT "_a_1nloeue_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_organizations_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "a_1nloeue_order_idx" ON "a_1nloeue" USING btree ("_order");
  CREATE INDEX "a_1nloeue_parent_id_idx" ON "a_1nloeue" USING btree ("_parent_id");
  CREATE INDEX "a_1nloeue_logo_image_idx" ON "a_1nloeue" USING btree ("logo_image_id");
  CREATE INDEX "_a_1nloeue_v_order_idx" ON "_a_1nloeue_v" USING btree ("_order");
  CREATE INDEX "_a_1nloeue_v_parent_id_idx" ON "_a_1nloeue_v" USING btree ("_parent_id");
  CREATE INDEX "_a_1nloeue_v_logo_image_idx" ON "_a_1nloeue_v" USING btree ("logo_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "a_1nloeue" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_1nloeue_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "a_1nloeue" CASCADE;
  DROP TABLE "_a_1nloeue_v" CASCADE;
  ALTER TABLE "page_about" ALTER COLUMN "hero_image_alt" SET DEFAULT '';
  ALTER TABLE "_page_about_v" ALTER COLUMN "version_hero_image_alt" SET DEFAULT '';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "closing_ctas_professionals_heading" SET DEFAULT 'Find Your Next Healthcare Role';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "closing_ctas_professionals_body" SET DEFAULT 'Create your free profile in the KeRaeva app to see jobs and urgent shifts matched to your role and availability.';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "closing_ctas_organizations_heading" SET DEFAULT 'Start Hiring Smarter Today';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "closing_ctas_organizations_body" SET DEFAULT 'Reach verified healthcare professionals, fill urgent shifts and review AI-assessed candidates in one platform.';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_closing_ctas_professionals_heading" SET DEFAULT 'Find Your Next Healthcare Role';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_closing_ctas_professionals_body" SET DEFAULT 'Create your free profile in the KeRaeva app to see jobs and urgent shifts matched to your role and availability.';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_closing_ctas_organizations_heading" SET DEFAULT 'Start Hiring Smarter Today';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_closing_ctas_organizations_body" SET DEFAULT 'Reach verified healthcare professionals, fill urgent shifts and review AI-assessed candidates in one platform.';
  ALTER TABLE "posts" DROP COLUMN "author_title";
  ALTER TABLE "posts" DROP COLUMN "author_profile_url";
  ALTER TABLE "posts" DROP COLUMN "author_bio";
  ALTER TABLE "_posts_v" DROP COLUMN "version_author_title";
  ALTER TABLE "_posts_v" DROP COLUMN "version_author_profile_url";
  ALTER TABLE "_posts_v" DROP COLUMN "version_author_bio";
  ALTER TABLE "site_settings" DROP COLUMN "company_founding_date";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_company_founding_date";
  ALTER TABLE "page_organizations" DROP COLUMN "partners_show";
  ALTER TABLE "page_organizations" DROP COLUMN "partners_heading";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_partners_show";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_partners_heading";
  ALTER TABLE "page_careers" DROP COLUMN "career_cta_image_alt";
  ALTER TABLE "_page_careers_v" DROP COLUMN "version_career_cta_image_alt";`)
}
