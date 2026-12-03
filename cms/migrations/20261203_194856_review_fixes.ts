import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_page_not_found_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__page_not_found_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "a_1mbbfm1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Recruiter Login',
  	"link" varchar DEFAULT 'https://recruiter.keraeva.com',
  	"description" varchar DEFAULT 'For healthcare organizations and hiring teams'
  );
  
  CREATE TABLE "_a_1mbbfm1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Recruiter Login',
  	"link" varchar DEFAULT 'https://recruiter.keraeva.com',
  	"description" varchar DEFAULT 'For healthcare organizations and hiring teams',
  	"_uuid" varchar
  );
  
  CREATE TABLE "a_1u5gyg1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Healthcare Organizations',
  	"link" varchar DEFAULT '/medical-organizations',
  	"description" varchar DEFAULT 'Hire faster and fill urgent shifts'
  );
  
  CREATE TABLE "page_not_found" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar DEFAULT 'Page Not Found | KeRaeva',
  	"seo_description" varchar DEFAULT 'The page you were looking for has moved or no longer exists.',
  	"content_eyebrow" varchar DEFAULT 'Error 404',
  	"content_heading" varchar DEFAULT 'We Couldn''t Find **That Page**',
  	"content_body" varchar DEFAULT 'The link may be out of date, or the page may have moved. Here are some good places to continue.',
  	"content_primary_button_label" varchar DEFAULT 'Back to Home',
  	"content_primary_button_link" varchar DEFAULT '/',
  	"content_secondary_button_label" varchar DEFAULT 'Contact Us',
  	"content_secondary_button_link" varchar DEFAULT '/contact-us',
  	"content_links_heading" varchar DEFAULT 'Popular pages',
  	"_status" "enum_page_not_found_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_a_1u5gyg1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Healthcare Organizations',
  	"link" varchar DEFAULT '/medical-organizations',
  	"description" varchar DEFAULT 'Hire faster and fill urgent shifts',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_not_found_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar DEFAULT 'Page Not Found | KeRaeva',
  	"version_seo_description" varchar DEFAULT 'The page you were looking for has moved or no longer exists.',
  	"version_content_eyebrow" varchar DEFAULT 'Error 404',
  	"version_content_heading" varchar DEFAULT 'We Couldn''t Find **That Page**',
  	"version_content_body" varchar DEFAULT 'The link may be out of date, or the page may have moved. Here are some good places to continue.',
  	"version_content_primary_button_label" varchar DEFAULT 'Back to Home',
  	"version_content_primary_button_link" varchar DEFAULT '/',
  	"version_content_secondary_button_label" varchar DEFAULT 'Contact Us',
  	"version_content_secondary_button_link" varchar DEFAULT '/contact-us',
  	"version_content_links_heading" varchar DEFAULT 'Popular pages',
  	"version__status" "enum__page_not_found_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "header_footer" ALTER COLUMN "header_primary_button_label" SET DEFAULT 'Log In';
  ALTER TABLE "_header_footer_v" ALTER COLUMN "version_header_primary_button_label" SET DEFAULT 'Log In';
  ALTER TABLE "a_1qbo9hm" ALTER COLUMN "icon" SET DEFAULT 'Zap';
  ALTER TABLE "_a_1qbo9hm_v" ALTER COLUMN "icon" SET DEFAULT 'Zap';
  ALTER TABLE "page_professionals" ALTER COLUMN "seo_title" SET DEFAULT 'Healthcare Jobs & Urgent Shifts App in Canada | KeRaeva';
  ALTER TABLE "page_professionals" ALTER COLUMN "app_features_heading" SET DEFAULT 'Your **All-in-One** Healthcare Career App';
  ALTER TABLE "_page_professionals_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Healthcare Jobs & Urgent Shifts App in Canada | KeRaeva';
  ALTER TABLE "_page_professionals_v" ALTER COLUMN "version_app_features_heading" SET DEFAULT 'Your **All-in-One** Healthcare Career App';
  ALTER TABLE "a_djauwz" ALTER COLUMN "icon" SET DEFAULT 'ListChecks';
  ALTER TABLE "a_16aa8qx" ALTER COLUMN "icon" SET DEFAULT 'Zap';
  ALTER TABLE "page_organizations" ALTER COLUMN "seo_title" SET DEFAULT 'Healthcare Staffing & AI Hiring Platform | KeRaeva';
  ALTER TABLE "page_organizations" ALTER COLUMN "seo_description" SET DEFAULT 'Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian hospitals, clinics and care teams.';
  ALTER TABLE "_a_djauwz_v" ALTER COLUMN "icon" SET DEFAULT 'ListChecks';
  ALTER TABLE "_a_16aa8qx_v" ALTER COLUMN "icon" SET DEFAULT 'Zap';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Healthcare Staffing & AI Hiring Platform | KeRaeva';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian hospitals, clinics and care teams.';
  ALTER TABLE "page_contact" ALTER COLUMN "seo_title" SET DEFAULT 'Contact KeRaeva | Healthcare Hiring Platform Canada';
  ALTER TABLE "page_contact" ALTER COLUMN "seo_description" SET DEFAULT 'Talk to KeRaeva about hiring healthcare professionals, filling urgent shifts, a demo, partnerships, media or general questions. We reply by email.';
  ALTER TABLE "_page_contact_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Contact KeRaeva | Healthcare Hiring Platform Canada';
  ALTER TABLE "_page_contact_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Talk to KeRaeva about hiring healthcare professionals, filling urgent shifts, a demo, partnerships, media or general questions. We reply by email.';
  ALTER TABLE "page_support" ALTER COLUMN "seo_title" SET DEFAULT 'Help & Support: App & Recruiter Platform | KeRaeva';
  ALTER TABLE "_page_support_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Help & Support: App & Recruiter Platform | KeRaeva';
  ALTER TABLE "page_pricing" ALTER COLUMN "seo_title" SET DEFAULT 'Pricing for Healthcare Hiring & Staffing | KeRaeva';
  ALTER TABLE "page_pricing" ALTER COLUMN "hero_heading" SET DEFAULT 'Simple, Flexible **Pricing**';
  ALTER TABLE "_page_pricing_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Pricing for Healthcare Hiring & Staffing | KeRaeva';
  ALTER TABLE "_page_pricing_v" ALTER COLUMN "version_hero_heading" SET DEFAULT 'Simple, Flexible **Pricing**';
  ALTER TABLE "page_careers" ALTER COLUMN "seo_title" SET DEFAULT 'Careers at KeRaeva | Healthcare Tech Jobs in Canada';
  ALTER TABLE "page_careers" ALTER COLUMN "seo_description" SET DEFAULT 'Explore careers at KeRaeva and help build the AI-powered healthcare workforce platform for Canada. See open roles and how to apply.';
  ALTER TABLE "page_careers" ALTER COLUMN "page_header_intro" SET DEFAULT 'Jobs at KeRaeva: help us build better healthcare staffing across Canada. Looking for nursing or healthcare shifts instead? Find them in the KeRaeva app.';
  ALTER TABLE "_page_careers_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Careers at KeRaeva | Healthcare Tech Jobs in Canada';
  ALTER TABLE "_page_careers_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Explore careers at KeRaeva and help build the AI-powered healthcare workforce platform for Canada. See open roles and how to apply.';
  ALTER TABLE "_page_careers_v" ALTER COLUMN "version_page_header_intro" SET DEFAULT 'Jobs at KeRaeva: help us build better healthcare staffing across Canada. Looking for nursing or healthcare shifts instead? Find them in the KeRaeva app.';
  ALTER TABLE "page_blog" ALTER COLUMN "seo_title" SET DEFAULT 'Healthcare Hiring & Career Insights Blog | KeRaeva';
  ALTER TABLE "_page_blog_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Healthcare Hiring & Career Insights Blog | KeRaeva';
  ALTER TABLE "a_1ut9146" ALTER COLUMN "title" SET DEFAULT 'App Actions, Siri & Spotlight';
  ALTER TABLE "a_1ut9146" ALTER COLUMN "description" SET DEFAULT 'Use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview. Siri and Spotlight come with the iOS app.';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "seo_title" SET DEFAULT 'AI Interviews & Matching for Healthcare Hiring | KeRaeva';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "seo_description" SET DEFAULT 'AI resume parsing, AI voice interviews and scorecards, AI-matched candidates, urgent shift matching and interview integrity checks for healthcare hiring.';
  ALTER TABLE "_a_1ut9146_v" ALTER COLUMN "title" SET DEFAULT 'App Actions, Siri & Spotlight';
  ALTER TABLE "_a_1ut9146_v" ALTER COLUMN "description" SET DEFAULT 'Use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview. Siri and Spotlight come with the iOS app.';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'AI Interviews & Matching for Healthcare Hiring | KeRaeva';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'AI resume parsing, AI voice interviews and scorecards, AI-matched candidates, urgent shift matching and interview integrity checks for healthcare hiring.';
  ALTER TABLE "posts" ADD COLUMN "seo_title" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_seo_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "seo_organization_description" varchar DEFAULT 'KeRaeva is an AI-powered healthcare workforce platform in Canada that connects healthcare organizations and professionals for hiring, urgent shift staffing, AI interviews and shift management.';
  ALTER TABLE "site_settings" ADD COLUMN "seo_ai_summary" varchar DEFAULT '# KeRaeva

> KeRaeva is an AI-powered healthcare workforce platform in Canada. Healthcare organizations (hospitals, clinics and care organizations) use it to hire and fill urgent shifts; healthcare professionals (such as nurses and allied health workers) use the KeRaeva app to find jobs and shifts, get verified and get paid. KeRaeva is operated by MedFaster Health Tech Inc.

## For healthcare organizations
- [Healthcare Organizations](https://keraeva.com/medical-organizations): job and shift posting, urgent staffing, AI-ranked candidates, AI interview scorecards, candidate pipeline, calendar and hiring dashboard
- [Pricing](https://keraeva.com/pricing): pricing tailored to each organization''s hiring and staffing needs

## For healthcare professionals
- [Healthcare Professionals](https://keraeva.com/medical-professionals): free app for verified profiles, AI interviews, recommended jobs, urgent shifts, shift check-in and wallet payouts
- The app is on Google Play; iPhone users can use https://candidate.keraeva.com until the iOS app is published

## AI
- [KeRaeva AI](https://keraeva.com/keraeva-ai): AI resume parsing, structured AI voice interviews with identity and liveness checks, scorecards and matching. AI assists; hiring decisions are made by people.

## Company
- [About](https://keraeva.com/about)
- [Blog](https://keraeva.com/blog)
- [Support and FAQs](https://keraeva.com/support)
- [Contact](https://keraeva.com/contact-us): support@keraeva.com
';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_seo_organization_description" varchar DEFAULT 'KeRaeva is an AI-powered healthcare workforce platform in Canada that connects healthcare organizations and professionals for hiring, urgent shift staffing, AI interviews and shift management.';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_seo_ai_summary" varchar DEFAULT '# KeRaeva

> KeRaeva is an AI-powered healthcare workforce platform in Canada. Healthcare organizations (hospitals, clinics and care organizations) use it to hire and fill urgent shifts; healthcare professionals (such as nurses and allied health workers) use the KeRaeva app to find jobs and shifts, get verified and get paid. KeRaeva is operated by MedFaster Health Tech Inc.

## For healthcare organizations
- [Healthcare Organizations](https://keraeva.com/medical-organizations): job and shift posting, urgent staffing, AI-ranked candidates, AI interview scorecards, candidate pipeline, calendar and hiring dashboard
- [Pricing](https://keraeva.com/pricing): pricing tailored to each organization''s hiring and staffing needs

## For healthcare professionals
- [Healthcare Professionals](https://keraeva.com/medical-professionals): free app for verified profiles, AI interviews, recommended jobs, urgent shifts, shift check-in and wallet payouts
- The app is on Google Play; iPhone users can use https://candidate.keraeva.com until the iOS app is published

## AI
- [KeRaeva AI](https://keraeva.com/keraeva-ai): AI resume parsing, structured AI voice interviews with identity and liveness checks, scorecards and matching. AI assists; hiring decisions are made by people.

## Company
- [About](https://keraeva.com/about)
- [Blog](https://keraeva.com/blog)
- [Support and FAQs](https://keraeva.com/support)
- [Contact](https://keraeva.com/contact-us): support@keraeva.com
';
  ALTER TABLE "tracking" ADD COLUMN "site_verification_google_site_verification" varchar DEFAULT '';
  ALTER TABLE "tracking" ADD COLUMN "site_verification_bing_site_verification" varchar DEFAULT '';
  ALTER TABLE "_tracking_v" ADD COLUMN "version_site_verification_google_site_verification" varchar DEFAULT '';
  ALTER TABLE "_tracking_v" ADD COLUMN "version_site_verification_bing_site_verification" varchar DEFAULT '';
  ALTER TABLE "page_contact" ADD COLUMN "intro_email_label" varchar DEFAULT 'Email';
  ALTER TABLE "_page_contact_v" ADD COLUMN "version_intro_email_label" varchar DEFAULT 'Email';
  ALTER TABLE "page_popups" ADD COLUMN "series_a_show_on_pages" varchar DEFAULT '';
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_show_on_pages" varchar DEFAULT '';
  ALTER TABLE "a_1mbbfm1" ADD CONSTRAINT "a_1mbbfm1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1mbbfm1_v" ADD CONSTRAINT "_a_1mbbfm1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_1u5gyg1" ADD CONSTRAINT "a_1u5gyg1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_not_found"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1u5gyg1_v" ADD CONSTRAINT "_a_1u5gyg1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_not_found_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "a_1mbbfm1_order_idx" ON "a_1mbbfm1" USING btree ("_order");
  CREATE INDEX "a_1mbbfm1_parent_id_idx" ON "a_1mbbfm1" USING btree ("_parent_id");
  CREATE INDEX "_a_1mbbfm1_v_order_idx" ON "_a_1mbbfm1_v" USING btree ("_order");
  CREATE INDEX "_a_1mbbfm1_v_parent_id_idx" ON "_a_1mbbfm1_v" USING btree ("_parent_id");
  CREATE INDEX "a_1u5gyg1_order_idx" ON "a_1u5gyg1" USING btree ("_order");
  CREATE INDEX "a_1u5gyg1_parent_id_idx" ON "a_1u5gyg1" USING btree ("_parent_id");
  CREATE INDEX "page_not_found__status_idx" ON "page_not_found" USING btree ("_status");
  CREATE INDEX "_a_1u5gyg1_v_order_idx" ON "_a_1u5gyg1_v" USING btree ("_order");
  CREATE INDEX "_a_1u5gyg1_v_parent_id_idx" ON "_a_1u5gyg1_v" USING btree ("_parent_id");
  CREATE INDEX "_page_not_found_v_version_version__status_idx" ON "_page_not_found_v" USING btree ("version__status");
  CREATE INDEX "_page_not_found_v_created_at_idx" ON "_page_not_found_v" USING btree ("created_at");
  CREATE INDEX "_page_not_found_v_updated_at_idx" ON "_page_not_found_v" USING btree ("updated_at");
  CREATE INDEX "_page_not_found_v_latest_idx" ON "_page_not_found_v" USING btree ("latest");
  CREATE INDEX "_page_not_found_v_autosave_idx" ON "_page_not_found_v" USING btree ("autosave");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "a_1mbbfm1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_1mbbfm1_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "a_1u5gyg1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_not_found" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_1u5gyg1_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_not_found_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "a_1mbbfm1" CASCADE;
  DROP TABLE "_a_1mbbfm1_v" CASCADE;
  DROP TABLE "a_1u5gyg1" CASCADE;
  DROP TABLE "page_not_found" CASCADE;
  DROP TABLE "_a_1u5gyg1_v" CASCADE;
  DROP TABLE "_page_not_found_v" CASCADE;
  ALTER TABLE "header_footer" ALTER COLUMN "header_primary_button_label" SET DEFAULT 'Login as Recruiter';
  ALTER TABLE "_header_footer_v" ALTER COLUMN "version_header_primary_button_label" SET DEFAULT 'Login as Recruiter';
  ALTER TABLE "a_1qbo9hm" ALTER COLUMN "icon" SET DEFAULT 'Siren';
  ALTER TABLE "_a_1qbo9hm_v" ALTER COLUMN "icon" SET DEFAULT 'Siren';
  ALTER TABLE "page_professionals" ALTER COLUMN "seo_title" SET DEFAULT 'Healthcare Professionals | Jobs, Urgent Shifts & AI Interviews | KeRaeva';
  ALTER TABLE "page_professionals" ALTER COLUMN "app_features_heading" SET DEFAULT 'Your **All-in-One** Healthcare career App';
  ALTER TABLE "_page_professionals_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Healthcare Professionals | Jobs, Urgent Shifts & AI Interviews | KeRaeva';
  ALTER TABLE "_page_professionals_v" ALTER COLUMN "version_app_features_heading" SET DEFAULT 'Your **All-in-One** Healthcare career App';
  ALTER TABLE "a_djauwz" ALTER COLUMN "icon" SET DEFAULT 'Wand2';
  ALTER TABLE "a_16aa8qx" ALTER COLUMN "icon" SET DEFAULT 'Siren';
  ALTER TABLE "page_organizations" ALTER COLUMN "seo_title" SET DEFAULT 'Healthcare Organizations | AI Hiring & Urgent Staffing | KeRaeva';
  ALTER TABLE "page_organizations" ALTER COLUMN "seo_description" SET DEFAULT 'Hire verified healthcare professionals, review AI interview scorecards, fill urgent shifts and track shifts to payment with KeRaeva, built for Canadian hospitals, clinics and care organizations.';
  ALTER TABLE "_a_djauwz_v" ALTER COLUMN "icon" SET DEFAULT 'Wand2';
  ALTER TABLE "_a_16aa8qx_v" ALTER COLUMN "icon" SET DEFAULT 'Siren';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Healthcare Organizations | AI Hiring & Urgent Staffing | KeRaeva';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Hire verified healthcare professionals, review AI interview scorecards, fill urgent shifts and track shifts to payment with KeRaeva, built for Canadian hospitals, clinics and care organizations.';
  ALTER TABLE "page_contact" ALTER COLUMN "seo_title" SET DEFAULT 'Contact Us | KeRaeva';
  ALTER TABLE "page_contact" ALTER COLUMN "seo_description" SET DEFAULT 'Talk to KeRaeva about hiring healthcare professionals, partnerships, media or general questions.';
  ALTER TABLE "_page_contact_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Contact Us | KeRaeva';
  ALTER TABLE "_page_contact_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Talk to KeRaeva about hiring healthcare professionals, partnerships, media or general questions.';
  ALTER TABLE "page_support" ALTER COLUMN "seo_title" SET DEFAULT 'Support | KeRaeva';
  ALTER TABLE "_page_support_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Support | KeRaeva';
  ALTER TABLE "page_pricing" ALTER COLUMN "seo_title" SET DEFAULT 'Pricing | KeRaeva';
  ALTER TABLE "page_pricing" ALTER COLUMN "hero_heading" SET DEFAULT 'Simple, Transparent **Pricing**';
  ALTER TABLE "_page_pricing_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Pricing | KeRaeva';
  ALTER TABLE "_page_pricing_v" ALTER COLUMN "version_hero_heading" SET DEFAULT 'Simple, Transparent **Pricing**';
  ALTER TABLE "page_careers" ALTER COLUMN "seo_title" SET DEFAULT 'Careers | KeRaeva';
  ALTER TABLE "page_careers" ALTER COLUMN "seo_description" SET DEFAULT 'Explore careers at KeRaeva and help build the AI-powered healthcare workforce platform for Canada.';
  ALTER TABLE "page_careers" ALTER COLUMN "page_header_intro" SET DEFAULT 'Help us build better healthcare staffing across Canada. See our open roles below.';
  ALTER TABLE "_page_careers_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Careers | KeRaeva';
  ALTER TABLE "_page_careers_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Explore careers at KeRaeva and help build the AI-powered healthcare workforce platform for Canada.';
  ALTER TABLE "_page_careers_v" ALTER COLUMN "version_page_header_intro" SET DEFAULT 'Help us build better healthcare staffing across Canada. See our open roles below.';
  ALTER TABLE "page_blog" ALTER COLUMN "seo_title" SET DEFAULT 'Blog | KeRaeva';
  ALTER TABLE "_page_blog_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Blog | KeRaeva';
  ALTER TABLE "a_1ut9146" ALTER COLUMN "title" SET DEFAULT 'Siri, Spotlight & App Actions';
  ALTER TABLE "a_1ut9146" ALTER COLUMN "description" SET DEFAULT 'Ask Siri or use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview.';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "seo_title" SET DEFAULT 'KeRaeva AI | AI Interviews, Matching & Smart Features for Healthcare Hiring';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "seo_description" SET DEFAULT 'See every AI and smart feature in KeRaeva: AI resume parsing, AI voice interviews and scorecards, AI-matched candidates, urgent shift matching, interview integrity checks and smart phone features.';
  ALTER TABLE "_a_1ut9146_v" ALTER COLUMN "title" SET DEFAULT 'Siri, Spotlight & App Actions';
  ALTER TABLE "_a_1ut9146_v" ALTER COLUMN "description" SET DEFAULT 'Ask Siri or use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview.';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'KeRaeva AI | AI Interviews, Matching & Smart Features for Healthcare Hiring';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'See every AI and smart feature in KeRaeva: AI resume parsing, AI voice interviews and scorecards, AI-matched candidates, urgent shift matching, interview integrity checks and smart phone features.';
  ALTER TABLE "posts" DROP COLUMN "seo_title";
  ALTER TABLE "_posts_v" DROP COLUMN "version_seo_title";
  ALTER TABLE "site_settings" DROP COLUMN "seo_organization_description";
  ALTER TABLE "site_settings" DROP COLUMN "seo_ai_summary";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_seo_organization_description";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_seo_ai_summary";
  ALTER TABLE "tracking" DROP COLUMN "site_verification_google_site_verification";
  ALTER TABLE "tracking" DROP COLUMN "site_verification_bing_site_verification";
  ALTER TABLE "_tracking_v" DROP COLUMN "version_site_verification_google_site_verification";
  ALTER TABLE "_tracking_v" DROP COLUMN "version_site_verification_bing_site_verification";
  ALTER TABLE "page_contact" DROP COLUMN "intro_email_label";
  ALTER TABLE "_page_contact_v" DROP COLUMN "version_intro_email_label";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_show_on_pages";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_show_on_pages";
  DROP TYPE "public"."enum_page_not_found_status";
  DROP TYPE "public"."enum__page_not_found_v_version_status";`)
}
