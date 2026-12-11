import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."e_7657p0" AS ENUM('pill', 'rounded', 'square');
  CREATE TYPE "public"."e_1klmtio" AS ENUM('400', '500', '600', '700');
  CREATE TYPE "public"."e_9d81c4" AS ENUM('normal', 'uppercase');
  CREATE TYPE "public"."e_6tns4u" AS ENUM('show', 'hide');
  CREATE TYPE "public"."e_1vt85nf" AS ENUM('full', 'auto');
  CREATE TABLE "a_9f1ew2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"background_color" varchar DEFAULT '#F3651B',
  	"text_color" varchar DEFAULT '#FFFFFF',
  	"border_color" varchar DEFAULT '#F3651B',
  	"hover_background_color" varchar DEFAULT '#E2560F',
  	"hover_text_color" varchar DEFAULT '#FFFFFF',
  	"hover_border_color" varchar DEFAULT '#E2560F'
  );
  
  CREATE TABLE "_a_9f1ew2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"background_color" varchar DEFAULT '#F3651B',
  	"text_color" varchar DEFAULT '#FFFFFF',
  	"border_color" varchar DEFAULT '#F3651B',
  	"hover_background_color" varchar DEFAULT '#E2560F',
  	"hover_text_color" varchar DEFAULT '#FFFFFF',
  	"hover_border_color" varchar DEFAULT '#E2560F',
  	"_uuid" varchar
  );
  
  ALTER TABLE "site_settings" ALTER COLUMN "apps_app_store_url" SET DEFAULT 'https://apps.apple.com/ca/app/keraeva-healthcare-jobs/id6763727004';
  ALTER TABLE "site_settings" ALTER COLUMN "seo_ai_summary" SET DEFAULT '# KeRaeva
  
  > KeRaeva is an AI-powered healthcare workforce platform in Canada. Healthcare organizations (hospitals, clinics and care organizations) use it to hire and fill urgent shifts; healthcare professionals (such as nurses and allied health workers) use the KeRaeva app to find jobs and shifts, get verified and get paid. KeRaeva is operated by MedFaster Health Tech Inc.
  
  ## For healthcare organizations
  - [Healthcare Organizations](https://keraeva.com/medical-organizations): job and shift posting, urgent staffing, AI-ranked candidates, AI interview scorecards, candidate pipeline, calendar and hiring dashboard
  - [Pricing](https://keraeva.com/pricing): pricing tailored to each organization''s hiring and staffing needs
  
  ## For healthcare professionals
  - [Healthcare Professionals](https://keraeva.com/medical-professionals): free app for verified profiles, AI interviews, recommended jobs, urgent shifts, shift check-in and wallet payouts
  - The app is on Google Play (https://play.google.com/store/apps/details?id=com.keraeva) and the App Store (https://apps.apple.com/ca/app/keraeva-healthcare-jobs/id6763727004)
  
  ## AI
  - [KeRaeva AI](https://keraeva.com/keraeva-ai): AI resume parsing, structured AI voice interviews with identity and liveness checks, scorecards and matching. AI assists; hiring decisions are made by people.
  
  ## Company
  - [About](https://keraeva.com/about)
  - [Blog](https://keraeva.com/blog)
  - [Support and FAQs](https://keraeva.com/support)
  - [Contact](https://keraeva.com/contact-us): support@keraeva.com
  ';
  ALTER TABLE "_site_settings_v" ALTER COLUMN "version_apps_app_store_url" SET DEFAULT 'https://apps.apple.com/ca/app/keraeva-healthcare-jobs/id6763727004';
  ALTER TABLE "_site_settings_v" ALTER COLUMN "version_seo_ai_summary" SET DEFAULT '# KeRaeva
  
  > KeRaeva is an AI-powered healthcare workforce platform in Canada. Healthcare organizations (hospitals, clinics and care organizations) use it to hire and fill urgent shifts; healthcare professionals (such as nurses and allied health workers) use the KeRaeva app to find jobs and shifts, get verified and get paid. KeRaeva is operated by MedFaster Health Tech Inc.
  
  ## For healthcare organizations
  - [Healthcare Organizations](https://keraeva.com/medical-organizations): job and shift posting, urgent staffing, AI-ranked candidates, AI interview scorecards, candidate pipeline, calendar and hiring dashboard
  - [Pricing](https://keraeva.com/pricing): pricing tailored to each organization''s hiring and staffing needs
  
  ## For healthcare professionals
  - [Healthcare Professionals](https://keraeva.com/medical-professionals): free app for verified profiles, AI interviews, recommended jobs, urgent shifts, shift check-in and wallet payouts
  - The app is on Google Play (https://play.google.com/store/apps/details?id=com.keraeva) and the App Store (https://apps.apple.com/ca/app/keraeva-healthcare-jobs/id6763727004)
  
  ## AI
  - [KeRaeva AI](https://keraeva.com/keraeva-ai): AI resume parsing, structured AI voice interviews with identity and liveness checks, scorecards and matching. AI assists; hiring decisions are made by people.
  
  ## Company
  - [About](https://keraeva.com/about)
  - [Blog](https://keraeva.com/blog)
  - [Support and FAQs](https://keraeva.com/support)
  - [Contact](https://keraeva.com/contact-us): support@keraeva.com
  ';
  ALTER TABLE "page_home" ALTER COLUMN "seo_description" SET DEFAULT 'Hire, verify and match healthcare professionals, fill urgent shifts and track shifts to payment with KeRaeva, the AI-powered workforce platform for Canada.';
  ALTER TABLE "page_home" ALTER COLUMN "ecosystem_download_body" SET DEFAULT 'Scan the code for Android, or get KeRaeva on the App Store for iPhone.';
  ALTER TABLE "_page_home_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Hire, verify and match healthcare professionals, fill urgent shifts and track shifts to payment with KeRaeva, the AI-powered workforce platform for Canada.';
  ALTER TABLE "_page_home_v" ALTER COLUMN "version_ecosystem_download_body" SET DEFAULT 'Scan the code for Android, or get KeRaeva on the App Store for iPhone.';
  ALTER TABLE "a_1xluygq" ALTER COLUMN "description" SET DEFAULT 'Follow every role from Open to Reviewing, Shortlisted, Interview and Hired, with each applicant''s AI interview score beside their name.';
  ALTER TABLE "page_organizations" ALTER COLUMN "seo_description" SET DEFAULT 'Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian healthcare teams.';
  ALTER TABLE "page_organizations" ALTER COLUMN "hero_image_alt" SET DEFAULT 'KeRaeva recruiter dashboard with job and shift counts, today''s operations and quick actions, shown with sample data';
  ALTER TABLE "page_organizations" ALTER COLUMN "dashboard_body" SET DEFAULT 'Post jobs, review AI-assessed candidates, plan shift rotations and track hiring progress from one recruiter dashboard.';
  ALTER TABLE "page_organizations" ALTER COLUMN "confidence_image_alt" SET DEFAULT 'Sample candidate profile with AI interview score, strengths, risk flags and clinical competency scores';
  ALTER TABLE "_a_1xluygq_v" ALTER COLUMN "description" SET DEFAULT 'Follow every role from Open to Reviewing, Shortlisted, Interview and Hired, with each applicant''s AI interview score beside their name.';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian healthcare teams.';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_hero_image_alt" SET DEFAULT 'KeRaeva recruiter dashboard with job and shift counts, today''s operations and quick actions, shown with sample data';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_dashboard_body" SET DEFAULT 'Post jobs, review AI-assessed candidates, plan shift rotations and track hiring progress from one recruiter dashboard.';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_confidence_image_alt" SET DEFAULT 'Sample candidate profile with AI interview score, strengths, risk flags and clinical competency scores';
  ALTER TABLE "page_investors" ALTER COLUMN "seo_title" SET DEFAULT 'Invest in KeRaeva | AI Healthcare Workforce Platform';
  ALTER TABLE "_page_investors_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Invest in KeRaeva | AI Healthcare Workforce Platform';
  ALTER TABLE "a_yt29k1" ALTER COLUMN "description" SET DEFAULT 'Care should never wait on staffing. We help Canadian healthcare organizations find verified, ready-to-work professionals quickly, and give professionals a simpler way to find good-fit work, show their credentials and get paid.
  - Fill urgent and planned shifts faster with AI-powered matching
  - Review licences and credentials before anyone is hired
  - Keep shifts, check-ins and payments in one transparent place';
  ALTER TABLE "page_about" ALTER COLUMN "purpose_cta_label" SET DEFAULT 'Join Our Mission';
  ALTER TABLE "page_about" ALTER COLUMN "purpose_cta_link" SET DEFAULT '/careers';
  ALTER TABLE "_a_yt29k1_v" ALTER COLUMN "description" SET DEFAULT 'Care should never wait on staffing. We help Canadian healthcare organizations find verified, ready-to-work professionals quickly, and give professionals a simpler way to find good-fit work, show their credentials and get paid.
  - Fill urgent and planned shifts faster with AI-powered matching
  - Review licences and credentials before anyone is hired
  - Keep shifts, check-ins and payments in one transparent place';
  ALTER TABLE "_page_about_v" ALTER COLUMN "version_purpose_cta_label" SET DEFAULT 'Join Our Mission';
  ALTER TABLE "_page_about_v" ALTER COLUMN "version_purpose_cta_link" SET DEFAULT '/careers';
  ALTER TABLE "a_1ut9146" ALTER COLUMN "description" SET DEFAULT 'Ask Siri or use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview.';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "hero_image_alt" SET DEFAULT 'A sample AI-assessed candidate profile with interview score, strengths, risk flags and category scores';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "scorecard_image_alt" SET DEFAULT 'KeRaeva AI interview scorecard with summary, strengths, risk flags and category scores, shown with sample data';
  ALTER TABLE "_a_1ut9146_v" ALTER COLUMN "description" SET DEFAULT 'Ask Siri or use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview.';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_hero_image_alt" SET DEFAULT 'A sample AI-assessed candidate profile with interview score, strengths, risk flags and category scores';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_scorecard_image_alt" SET DEFAULT 'KeRaeva AI interview scorecard with summary, strengths, risk flags and category scores, shown with sample data';
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "primary_button_style" varchar DEFAULT '';
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "secondary_button_style" varchar DEFAULT '';
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "button_style" varchar DEFAULT '';
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "button_style" varchar DEFAULT '';
  ALTER TABLE "pages_blocks_job_openings" ADD COLUMN "button_style" varchar DEFAULT '';
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "button_style" varchar DEFAULT '';
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "primary_button_style" varchar DEFAULT '';
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "secondary_button_style" varchar DEFAULT '';
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "button_style" varchar DEFAULT '';
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "button_style" varchar DEFAULT '';
  ALTER TABLE "_pages_v_blocks_job_openings" ADD COLUMN "button_style" varchar DEFAULT '';
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "button_style" varchar DEFAULT '';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_shape" "e_7657p0" DEFAULT 'pill';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_corner_radius" numeric DEFAULT 12;
  ALTER TABLE "site_settings" ADD COLUMN "buttons_height" numeric DEFAULT 44;
  ALTER TABLE "site_settings" ADD COLUMN "buttons_mobile_height" numeric DEFAULT 48;
  ALTER TABLE "site_settings" ADD COLUMN "buttons_text_size" numeric DEFAULT 16;
  ALTER TABLE "site_settings" ADD COLUMN "buttons_mobile_text_size" numeric DEFAULT 16;
  ALTER TABLE "site_settings" ADD COLUMN "buttons_text_weight" "e_1klmtio" DEFAULT '500';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_text_case" "e_9d81c4" DEFAULT 'normal';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_side_padding" numeric DEFAULT 24;
  ALTER TABLE "site_settings" ADD COLUMN "buttons_border_width" numeric DEFAULT 1.5;
  ALTER TABLE "site_settings" ADD COLUMN "buttons_arrow" "e_6tns4u" DEFAULT 'show';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_mobile_width" "e_1vt85nf" DEFAULT 'full';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_solid_background_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_solid_text_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_solid_border_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_solid_hover_background_color" varchar DEFAULT '#E2560F';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_solid_hover_text_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_solid_hover_border_color" varchar DEFAULT '#E2560F';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_outline_background_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_outline_text_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_outline_border_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_outline_hover_background_color" varchar DEFAULT '#FEF0E7';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_outline_hover_text_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_outline_hover_border_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_light_background_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_light_text_color" varchar DEFAULT '#252B37';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_light_border_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_light_hover_background_color" varchar DEFAULT '#FEF0E7';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_light_hover_text_color" varchar DEFAULT '#252B37';
  ALTER TABLE "site_settings" ADD COLUMN "buttons_light_hover_border_color" varchar DEFAULT '#FEF0E7';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_shape" "e_7657p0" DEFAULT 'pill';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_corner_radius" numeric DEFAULT 12;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_height" numeric DEFAULT 44;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_mobile_height" numeric DEFAULT 48;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_text_size" numeric DEFAULT 16;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_mobile_text_size" numeric DEFAULT 16;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_text_weight" "e_1klmtio" DEFAULT '500';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_text_case" "e_9d81c4" DEFAULT 'normal';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_side_padding" numeric DEFAULT 24;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_border_width" numeric DEFAULT 1.5;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_arrow" "e_6tns4u" DEFAULT 'show';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_mobile_width" "e_1vt85nf" DEFAULT 'full';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_solid_background_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_solid_text_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_solid_border_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_solid_hover_background_color" varchar DEFAULT '#E2560F';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_solid_hover_text_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_solid_hover_border_color" varchar DEFAULT '#E2560F';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_outline_background_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_outline_text_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_outline_border_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_outline_hover_background_color" varchar DEFAULT '#FEF0E7';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_outline_hover_text_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_outline_hover_border_color" varchar DEFAULT '#F3651B';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_light_background_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_light_text_color" varchar DEFAULT '#252B37';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_light_border_color" varchar DEFAULT '#FFFFFF';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_light_hover_background_color" varchar DEFAULT '#FEF0E7';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_light_hover_text_color" varchar DEFAULT '#252B37';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_buttons_light_hover_border_color" varchar DEFAULT '#FEF0E7';
  ALTER TABLE "header_footer" ADD COLUMN "header_secondary_button_style" varchar DEFAULT '';
  ALTER TABLE "header_footer" ADD COLUMN "header_primary_button_style" varchar DEFAULT '';
  ALTER TABLE "header_footer" ADD COLUMN "footer_app_button_style" varchar DEFAULT '';
  ALTER TABLE "_header_footer_v" ADD COLUMN "version_header_secondary_button_style" varchar DEFAULT '';
  ALTER TABLE "_header_footer_v" ADD COLUMN "version_header_primary_button_style" varchar DEFAULT '';
  ALTER TABLE "_header_footer_v" ADD COLUMN "version_footer_app_button_style" varchar DEFAULT '';
  ALTER TABLE "a_j1z8bo" ADD COLUMN "cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "hero_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "hero_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "journey_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "urgent_staffing_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "urgent_staffing_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "ai_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "shift_to_payment_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "closing_ctas_professionals_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "closing_ctas_organizations_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_home" ADD COLUMN "closing_ctas_organizations_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_a_j1z8bo_v" ADD COLUMN "cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_hero_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_hero_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_journey_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_urgent_staffing_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_urgent_staffing_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_ai_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_shift_to_payment_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_closing_ctas_professionals_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_closing_ctas_organizations_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_home_v" ADD COLUMN "version_closing_ctas_organizations_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_professionals" ADD COLUMN "hero_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_professionals" ADD COLUMN "get_hired_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_professionals" ADD COLUMN "urgent_staffing_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_professionals" ADD COLUMN "urgent_staffing_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_professionals" ADD COLUMN "shift_to_payment_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_professionals" ADD COLUMN "next_career_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_professionals_v" ADD COLUMN "version_hero_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_professionals_v" ADD COLUMN "version_get_hired_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_professionals_v" ADD COLUMN "version_urgent_staffing_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_professionals_v" ADD COLUMN "version_urgent_staffing_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_professionals_v" ADD COLUMN "version_shift_to_payment_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_professionals_v" ADD COLUMN "version_next_career_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "hero_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "hero_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "hiring_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "urgent_staffing_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "urgent_staffing_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "shift_to_payment_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "data_driven_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "start_hiring_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_organizations" ADD COLUMN "start_hiring_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_hero_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_hero_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_hiring_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_urgent_staffing_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_urgent_staffing_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_shift_to_payment_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_data_driven_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_start_hiring_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_start_hiring_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "a_1xy6obb" ADD COLUMN "cta_style" varchar DEFAULT '';
  ALTER TABLE "_a_1xy6obb_v" ADD COLUMN "cta_style" varchar DEFAULT '';
  ALTER TABLE "page_careers" ADD COLUMN "career_cta_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_careers_v" ADD COLUMN "version_career_cta_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_primary_button_style" varchar DEFAULT '';
  ALTER TABLE "page_blog" ADD COLUMN "article_cta_secondary_button_style" varchar DEFAULT '';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_primary_button_style" varchar DEFAULT '';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_cta_secondary_button_style" varchar DEFAULT '';
  ALTER TABLE "page_about" ADD COLUMN "purpose_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_about" ADD COLUMN "closing_cta_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_about_v" ADD COLUMN "version_purpose_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_about_v" ADD COLUMN "version_closing_cta_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_keraeva_ai" ADD COLUMN "hero_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_keraeva_ai" ADD COLUMN "hero_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_keraeva_ai" ADD COLUMN "closing_ctas_professionals_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_keraeva_ai" ADD COLUMN "closing_ctas_organizations_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_keraeva_ai" ADD COLUMN "closing_ctas_organizations_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_keraeva_ai_v" ADD COLUMN "version_hero_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_keraeva_ai_v" ADD COLUMN "version_hero_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_keraeva_ai_v" ADD COLUMN "version_closing_ctas_professionals_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_keraeva_ai_v" ADD COLUMN "version_closing_ctas_organizations_primary_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_keraeva_ai_v" ADD COLUMN "version_closing_ctas_organizations_secondary_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_our_team" ADD COLUMN "intro_cta_style" varchar DEFAULT '';
  ALTER TABLE "_page_our_team_v" ADD COLUMN "version_intro_cta_style" varchar DEFAULT '';
  ALTER TABLE "page_not_found" ADD COLUMN "content_primary_button_style" varchar DEFAULT '';
  ALTER TABLE "page_not_found" ADD COLUMN "content_secondary_button_style" varchar DEFAULT '';
  ALTER TABLE "_page_not_found_v" ADD COLUMN "version_content_primary_button_style" varchar DEFAULT '';
  ALTER TABLE "_page_not_found_v" ADD COLUMN "version_content_secondary_button_style" varchar DEFAULT '';
  ALTER TABLE "page_popups" ADD COLUMN "series_a_primary_button_style" varchar DEFAULT '';
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_primary_button_style" varchar DEFAULT '';
  ALTER TABLE "a_9f1ew2" ADD CONSTRAINT "a_9f1ew2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_9f1ew2_v" ADD CONSTRAINT "_a_9f1ew2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "a_9f1ew2_order_idx" ON "a_9f1ew2" USING btree ("_order");
  CREATE INDEX "a_9f1ew2_parent_id_idx" ON "a_9f1ew2" USING btree ("_parent_id");
  CREATE INDEX "_a_9f1ew2_v_order_idx" ON "_a_9f1ew2_v" USING btree ("_order");
  CREATE INDEX "_a_9f1ew2_v_parent_id_idx" ON "_a_9f1ew2_v" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "a_9f1ew2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_9f1ew2_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "a_9f1ew2" CASCADE;
  DROP TABLE "_a_9f1ew2_v" CASCADE;
  ALTER TABLE "site_settings" ALTER COLUMN "apps_app_store_url" SET DEFAULT '';
  ALTER TABLE "site_settings" ALTER COLUMN "seo_ai_summary" SET DEFAULT '# KeRaeva
  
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
  ALTER TABLE "_site_settings_v" ALTER COLUMN "version_apps_app_store_url" SET DEFAULT '';
  ALTER TABLE "_site_settings_v" ALTER COLUMN "version_seo_ai_summary" SET DEFAULT '# KeRaeva
  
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
  ALTER TABLE "page_home" ALTER COLUMN "seo_description" SET DEFAULT 'Hire, verify and match healthcare professionals, fill urgent shifts and manage shifts and payments with KeRaeva, the AI-powered healthcare workforce platform for Canada.';
  ALTER TABLE "page_home" ALTER COLUMN "ecosystem_download_body" SET DEFAULT 'Scan to get KeRaeva on Android. iOS is coming soon.';
  ALTER TABLE "_page_home_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Hire, verify and match healthcare professionals, fill urgent shifts and manage shifts and payments with KeRaeva, the AI-powered healthcare workforce platform for Canada.';
  ALTER TABLE "_page_home_v" ALTER COLUMN "version_ecosystem_download_body" SET DEFAULT 'Scan to get KeRaeva on Android. iOS is coming soon.';
  ALTER TABLE "a_1xluygq" ALTER COLUMN "description" SET DEFAULT 'Move candidates from Applied to Shortlisted, Interviewed and Hired, with each person''s AI score on their card.';
  ALTER TABLE "page_organizations" ALTER COLUMN "seo_description" SET DEFAULT 'Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian hospitals, clinics and care teams.';
  ALTER TABLE "page_organizations" ALTER COLUMN "hero_image_alt" SET DEFAULT 'KeRaeva recruiter dashboard showing open jobs and a candidate pipeline';
  ALTER TABLE "page_organizations" ALTER COLUMN "dashboard_body" SET DEFAULT 'Post jobs, review AI-assessed candidates, schedule interviews and track hiring progress from one recruiter dashboard.';
  ALTER TABLE "page_organizations" ALTER COLUMN "confidence_image_alt" SET DEFAULT 'Candidate profile with uploaded documents, AI interview scores and strengths';
  ALTER TABLE "_a_1xluygq_v" ALTER COLUMN "description" SET DEFAULT 'Move candidates from Applied to Shortlisted, Interviewed and Hired, with each person''s AI score on their card.';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_seo_description" SET DEFAULT 'Hire verified healthcare professionals, review AI interview scorecards and fill urgent shifts with KeRaeva, built for Canadian hospitals, clinics and care teams.';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_hero_image_alt" SET DEFAULT 'KeRaeva recruiter dashboard showing open jobs and a candidate pipeline';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_dashboard_body" SET DEFAULT 'Post jobs, review AI-assessed candidates, schedule interviews and track hiring progress from one recruiter dashboard.';
  ALTER TABLE "_page_organizations_v" ALTER COLUMN "version_confidence_image_alt" SET DEFAULT 'Candidate profile with uploaded documents, AI interview scores and strengths';
  ALTER TABLE "page_investors" ALTER COLUMN "seo_title" SET DEFAULT 'Investors | KeRaeva';
  ALTER TABLE "_page_investors_v" ALTER COLUMN "version_seo_title" SET DEFAULT 'Investors | KeRaeva';
  ALTER TABLE "a_yt29k1" ALTER COLUMN "description" SET DEFAULT 'We aim to reduce staffing shortages and help healthcare organizations and professionals work together faster and more reliably.';
  ALTER TABLE "page_about" ALTER COLUMN "purpose_cta_label" SET DEFAULT 'Learn More';
  ALTER TABLE "page_about" ALTER COLUMN "purpose_cta_link" SET DEFAULT '/medical-organizations';
  ALTER TABLE "_a_yt29k1_v" ALTER COLUMN "description" SET DEFAULT 'We aim to reduce staffing shortages and help healthcare organizations and professionals work together faster and more reliably.';
  ALTER TABLE "_page_about_v" ALTER COLUMN "version_purpose_cta_label" SET DEFAULT 'Learn More';
  ALTER TABLE "_page_about_v" ALTER COLUMN "version_purpose_cta_link" SET DEFAULT '/medical-organizations';
  ALTER TABLE "a_1ut9146" ALTER COLUMN "description" SET DEFAULT 'Use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview. Siri and Spotlight come with the iOS app.';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "hero_image_alt" SET DEFAULT 'An AI-assessed candidate profile with uploaded documents, interview scores and strengths';
  ALTER TABLE "page_keraeva_ai" ALTER COLUMN "scorecard_image_alt" SET DEFAULT 'KeRaeva AI interview scorecard with conversational and behavioural round scores';
  ALTER TABLE "_a_1ut9146_v" ALTER COLUMN "description" SET DEFAULT 'Use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview. Siri and Spotlight come with the iOS app.';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_hero_image_alt" SET DEFAULT 'An AI-assessed candidate profile with uploaded documents, interview scores and strengths';
  ALTER TABLE "_page_keraeva_ai_v" ALTER COLUMN "version_scorecard_image_alt" SET DEFAULT 'KeRaeva AI interview scorecard with conversational and behavioural round scores';
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "primary_button_style";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "secondary_button_style";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "button_style";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "button_style";
  ALTER TABLE "pages_blocks_job_openings" DROP COLUMN "button_style";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "button_style";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "primary_button_style";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "secondary_button_style";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "button_style";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "button_style";
  ALTER TABLE "_pages_v_blocks_job_openings" DROP COLUMN "button_style";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "button_style";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_shape";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_corner_radius";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_height";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_mobile_height";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_text_size";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_mobile_text_size";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_text_weight";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_text_case";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_side_padding";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_border_width";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_arrow";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_mobile_width";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_solid_background_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_solid_text_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_solid_border_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_solid_hover_background_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_solid_hover_text_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_solid_hover_border_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_outline_background_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_outline_text_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_outline_border_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_outline_hover_background_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_outline_hover_text_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_outline_hover_border_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_light_background_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_light_text_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_light_border_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_light_hover_background_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_light_hover_text_color";
  ALTER TABLE "site_settings" DROP COLUMN "buttons_light_hover_border_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_shape";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_corner_radius";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_height";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_mobile_height";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_text_size";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_mobile_text_size";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_text_weight";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_text_case";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_side_padding";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_border_width";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_arrow";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_mobile_width";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_solid_background_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_solid_text_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_solid_border_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_solid_hover_background_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_solid_hover_text_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_solid_hover_border_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_outline_background_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_outline_text_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_outline_border_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_outline_hover_background_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_outline_hover_text_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_outline_hover_border_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_light_background_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_light_text_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_light_border_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_light_hover_background_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_light_hover_text_color";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_buttons_light_hover_border_color";
  ALTER TABLE "header_footer" DROP COLUMN "header_secondary_button_style";
  ALTER TABLE "header_footer" DROP COLUMN "header_primary_button_style";
  ALTER TABLE "header_footer" DROP COLUMN "footer_app_button_style";
  ALTER TABLE "_header_footer_v" DROP COLUMN "version_header_secondary_button_style";
  ALTER TABLE "_header_footer_v" DROP COLUMN "version_header_primary_button_style";
  ALTER TABLE "_header_footer_v" DROP COLUMN "version_footer_app_button_style";
  ALTER TABLE "a_j1z8bo" DROP COLUMN "cta_style";
  ALTER TABLE "page_home" DROP COLUMN "hero_primary_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "hero_secondary_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "journey_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "urgent_staffing_primary_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "urgent_staffing_secondary_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "ai_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "shift_to_payment_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "closing_ctas_professionals_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "closing_ctas_organizations_primary_cta_style";
  ALTER TABLE "page_home" DROP COLUMN "closing_ctas_organizations_secondary_cta_style";
  ALTER TABLE "_a_j1z8bo_v" DROP COLUMN "cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_hero_primary_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_hero_secondary_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_journey_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_urgent_staffing_primary_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_urgent_staffing_secondary_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_ai_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_shift_to_payment_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_closing_ctas_professionals_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_closing_ctas_organizations_primary_cta_style";
  ALTER TABLE "_page_home_v" DROP COLUMN "version_closing_ctas_organizations_secondary_cta_style";
  ALTER TABLE "page_professionals" DROP COLUMN "hero_cta_style";
  ALTER TABLE "page_professionals" DROP COLUMN "get_hired_cta_style";
  ALTER TABLE "page_professionals" DROP COLUMN "urgent_staffing_primary_cta_style";
  ALTER TABLE "page_professionals" DROP COLUMN "urgent_staffing_secondary_cta_style";
  ALTER TABLE "page_professionals" DROP COLUMN "shift_to_payment_cta_style";
  ALTER TABLE "page_professionals" DROP COLUMN "next_career_cta_style";
  ALTER TABLE "_page_professionals_v" DROP COLUMN "version_hero_cta_style";
  ALTER TABLE "_page_professionals_v" DROP COLUMN "version_get_hired_cta_style";
  ALTER TABLE "_page_professionals_v" DROP COLUMN "version_urgent_staffing_primary_cta_style";
  ALTER TABLE "_page_professionals_v" DROP COLUMN "version_urgent_staffing_secondary_cta_style";
  ALTER TABLE "_page_professionals_v" DROP COLUMN "version_shift_to_payment_cta_style";
  ALTER TABLE "_page_professionals_v" DROP COLUMN "version_next_career_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "hero_primary_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "hero_secondary_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "hiring_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "urgent_staffing_primary_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "urgent_staffing_secondary_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "shift_to_payment_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "data_driven_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "start_hiring_primary_cta_style";
  ALTER TABLE "page_organizations" DROP COLUMN "start_hiring_secondary_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_hero_primary_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_hero_secondary_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_hiring_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_urgent_staffing_primary_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_urgent_staffing_secondary_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_shift_to_payment_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_data_driven_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_start_hiring_primary_cta_style";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_start_hiring_secondary_cta_style";
  ALTER TABLE "a_1xy6obb" DROP COLUMN "cta_style";
  ALTER TABLE "_a_1xy6obb_v" DROP COLUMN "cta_style";
  ALTER TABLE "page_careers" DROP COLUMN "career_cta_cta_style";
  ALTER TABLE "_page_careers_v" DROP COLUMN "version_career_cta_cta_style";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_primary_button_style";
  ALTER TABLE "page_blog" DROP COLUMN "article_cta_secondary_button_style";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_primary_button_style";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_cta_secondary_button_style";
  ALTER TABLE "page_about" DROP COLUMN "purpose_cta_style";
  ALTER TABLE "page_about" DROP COLUMN "closing_cta_cta_style";
  ALTER TABLE "_page_about_v" DROP COLUMN "version_purpose_cta_style";
  ALTER TABLE "_page_about_v" DROP COLUMN "version_closing_cta_cta_style";
  ALTER TABLE "page_keraeva_ai" DROP COLUMN "hero_primary_cta_style";
  ALTER TABLE "page_keraeva_ai" DROP COLUMN "hero_secondary_cta_style";
  ALTER TABLE "page_keraeva_ai" DROP COLUMN "closing_ctas_professionals_cta_style";
  ALTER TABLE "page_keraeva_ai" DROP COLUMN "closing_ctas_organizations_primary_cta_style";
  ALTER TABLE "page_keraeva_ai" DROP COLUMN "closing_ctas_organizations_secondary_cta_style";
  ALTER TABLE "_page_keraeva_ai_v" DROP COLUMN "version_hero_primary_cta_style";
  ALTER TABLE "_page_keraeva_ai_v" DROP COLUMN "version_hero_secondary_cta_style";
  ALTER TABLE "_page_keraeva_ai_v" DROP COLUMN "version_closing_ctas_professionals_cta_style";
  ALTER TABLE "_page_keraeva_ai_v" DROP COLUMN "version_closing_ctas_organizations_primary_cta_style";
  ALTER TABLE "_page_keraeva_ai_v" DROP COLUMN "version_closing_ctas_organizations_secondary_cta_style";
  ALTER TABLE "page_our_team" DROP COLUMN "intro_cta_style";
  ALTER TABLE "_page_our_team_v" DROP COLUMN "version_intro_cta_style";
  ALTER TABLE "page_not_found" DROP COLUMN "content_primary_button_style";
  ALTER TABLE "page_not_found" DROP COLUMN "content_secondary_button_style";
  ALTER TABLE "_page_not_found_v" DROP COLUMN "version_content_primary_button_style";
  ALTER TABLE "_page_not_found_v" DROP COLUMN "version_content_secondary_button_style";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_primary_button_style";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_primary_button_style";
  DROP TYPE "public"."e_7657p0";
  DROP TYPE "public"."e_1klmtio";
  DROP TYPE "public"."e_9d81c4";
  DROP TYPE "public"."e_6tns4u";
  DROP TYPE "public"."e_1vt85nf";`)
}
