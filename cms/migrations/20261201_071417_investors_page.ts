import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."e_1miejxl" AS ENUM('Activity', 'ArrowRight', 'ArrowUpRight', 'Award', 'BadgeCheck', 'Bell', 'BellRing', 'Bookmark', 'Bot', 'Brain', 'BrainCircuit', 'Briefcase', 'Building2', 'Calendar', 'CalendarCheck', 'CalendarClock', 'ChartBar', 'CheckCircle2', 'CircleCheck', 'CircleSlash', 'ClipboardCheck', 'ClipboardList', 'Clock', 'CreditCard', 'Eye', 'FileCheck2', 'FileText', 'Gauge', 'Gift', 'Globe', 'GraduationCap', 'Handshake', 'Heart', 'HeartHandshake', 'HeartPulse', 'Hospital', 'Inbox', 'Layers', 'LayoutDashboard', 'LayoutGrid', 'Lightbulb', 'ListChecks', 'Lock', 'Mail', 'Map', 'MapPin', 'MessageSquare', 'MessageSquareText', 'Mic', 'Phone', 'Repeat', 'Rocket', 'Route', 'Scale', 'Scan', 'ScanFace', 'Search', 'Send', 'Shield', 'ShieldAlert', 'ShieldCheck', 'Siren', 'Smartphone', 'Sparkle', 'Sparkles', 'Star', 'Stethoscope', 'Target', 'ThumbsUp', 'Timer', 'ToggleRight', 'TrendingUp', 'User', 'UserCheck', 'UserPlus', 'UserRound', 'Users', 'Video', 'Wallet', 'Wand2', 'Zap');
  CREATE TYPE "public"."enum_page_investors_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__page_investors_v_version_status" AS ENUM('draft', 'published');
  ALTER TYPE "public"."enum_submission_type" ADD VALUE 'investor';
  CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "a_zlnvya" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Stage',
  	"value" varchar DEFAULT ''
  );
  
  CREATE TABLE "a_6kwm6q" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "e_1miejxl" DEFAULT 'Sparkles',
  	"title" varchar DEFAULT 'AI Interviews & Scorecards',
  	"description" varchar DEFAULT 'Candidates complete an AI interview and recruiters get a scorecard to review.'
  );
  
  CREATE TABLE "a_1iqhn8b" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "a_p7yf79" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "page_investors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar DEFAULT 'Investors | KeRaeva',
  	"seo_description" varchar DEFAULT 'KeRaeva is raising. Download our pitch deck or talk to our team about investing in the AI-powered healthcare workforce platform for Canada.',
  	"page_header_title" varchar DEFAULT 'Investors',
  	"page_header_breadcrumb" varchar DEFAULT 'Investors',
  	"hero_badge" varchar DEFAULT 'Now raising · Open to investor conversations',
  	"hero_heading" varchar DEFAULT 'Invest in the Future of Healthcare Staffing in Canada',
  	"hero_body" varchar DEFAULT 'KeRaeva is an AI-powered healthcare workforce platform connecting healthcare organizations and professionals across Canada. We''re actively raising to grow our team, our reach and our product, and we''d love to talk with investors who share that vision.',
  	"hero_deck_button_label" varchar DEFAULT 'Download Pitch Deck',
  	"hero_contact_button_label" varchar DEFAULT 'Talk to Our Team',
  	"round_show" boolean DEFAULT true,
  	"round_heading" varchar DEFAULT 'Our Current Round',
  	"round_subheading" varchar DEFAULT 'Key details at a glance',
  	"round_note" varchar DEFAULT 'Full details are in our pitch deck.',
  	"why_show" boolean DEFAULT true,
  	"why_eyebrow" varchar DEFAULT 'Why KeRaeva',
  	"why_heading" varchar DEFAULT 'A Platform That''s Already **Live**',
  	"why_body" varchar DEFAULT 'We''ve built and launched a working product for healthcare professionals and the organizations that hire them. Here''s what it does today.',
  	"contact_heading" varchar DEFAULT 'Interested in Investing?
  Let''s **Talk**',
  	"contact_body" varchar DEFAULT 'Tell us a little about yourself and your fund, and our founders will get back to you by email. Prefer to read first? Download our pitch deck.',
  	"contact_email_label" varchar DEFAULT 'Email',
  	"contact_phone_label" varchar DEFAULT 'Phone Number',
  	"contact_location_label" varchar DEFAULT 'Location',
  	"deck_deck_file_id" integer,
  	"deck_title" varchar DEFAULT 'KeRaeva Pitch Deck',
  	"deck_description" varchar DEFAULT 'PDF · Our product, market and plans',
  	"deck_button_label" varchar DEFAULT 'Download',
  	"deck_gate_heading" varchar DEFAULT 'Get the pitch deck',
  	"deck_gate_body" varchar DEFAULT 'Tell us who you are and your download will start right away.',
  	"deck_gate_submit_label" varchar DEFAULT 'Download Pitch Deck',
  	"deck_downloading_label" varchar DEFAULT 'Preparing your download...',
  	"deck_ready_message" varchar DEFAULT 'Thank you. Your download has started.',
  	"deck_download_again_label" varchar DEFAULT 'Download again',
  	"form_name_label" varchar DEFAULT 'Full Name',
  	"form_name_placeholder" varchar DEFAULT 'Your full name',
  	"form_email_label" varchar DEFAULT 'Email Address',
  	"form_email_placeholder" varchar DEFAULT 'you@yourfund.com',
  	"form_firm_label" varchar DEFAULT 'Firm or Company',
  	"form_firm_placeholder" varchar DEFAULT 'Fund, company or “Independent”',
  	"form_investor_type_label" varchar DEFAULT 'Investor Type',
  	"form_investor_type_placeholder" varchar DEFAULT 'Select one',
  	"form_cheque_size_label" varchar DEFAULT 'Typical Cheque Size',
  	"form_cheque_size_placeholder" varchar DEFAULT 'Select a range',
  	"form_phone_label" varchar DEFAULT 'Phone Number',
  	"form_phone_placeholder" varchar DEFAULT '(403) 555-0123',
  	"form_optional_label" varchar DEFAULT '(optional)',
  	"form_message_label" varchar DEFAULT 'Message',
  	"form_message_placeholder" varchar DEFAULT 'Tell us about your fund, your focus and what you''d like to know about KeRaeva.',
  	"form_deck_checkbox_label" varchar DEFAULT 'I''d also like the pitch deck',
  	"form_submit_label" varchar DEFAULT 'Send to Our Team',
  	"form_sending_label" varchar DEFAULT 'Sending...',
  	"form_success_message" varchar DEFAULT 'Thank you. Your message has been sent and our team will get back to you by email.',
  	"form_privacy_note" varchar DEFAULT 'We only use your details to reply to you.',
  	"form_privacy_link_label" varchar DEFAULT 'Privacy Policy',
  	"form_error_messages_name_required" varchar DEFAULT 'Please enter your name',
  	"form_error_messages_email_required" varchar DEFAULT 'Please enter your email',
  	"form_error_messages_email_invalid" varchar DEFAULT 'Please enter a valid email',
  	"form_error_messages_phone_invalid" varchar DEFAULT 'Please enter a valid phone number',
  	"form_error_messages_investor_type_required" varchar DEFAULT 'Please choose an investor type',
  	"form_error_messages_message_required" varchar DEFAULT 'Please enter a message',
  	"form_error_messages_message_too_short" varchar DEFAULT 'Message must be at least 10 characters',
  	"_status" "enum_page_investors_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_a_zlnvya_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Stage',
  	"value" varchar DEFAULT '',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_a_6kwm6q_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "e_1miejxl" DEFAULT 'Sparkles',
  	"title" varchar DEFAULT 'AI Interviews & Scorecards',
  	"description" varchar DEFAULT 'Candidates complete an AI interview and recruiters get a scorecard to review.',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_a_1iqhn8b_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_a_p7yf79_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_investors_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar DEFAULT 'Investors | KeRaeva',
  	"version_seo_description" varchar DEFAULT 'KeRaeva is raising. Download our pitch deck or talk to our team about investing in the AI-powered healthcare workforce platform for Canada.',
  	"version_page_header_title" varchar DEFAULT 'Investors',
  	"version_page_header_breadcrumb" varchar DEFAULT 'Investors',
  	"version_hero_badge" varchar DEFAULT 'Now raising · Open to investor conversations',
  	"version_hero_heading" varchar DEFAULT 'Invest in the Future of Healthcare Staffing in Canada',
  	"version_hero_body" varchar DEFAULT 'KeRaeva is an AI-powered healthcare workforce platform connecting healthcare organizations and professionals across Canada. We''re actively raising to grow our team, our reach and our product, and we''d love to talk with investors who share that vision.',
  	"version_hero_deck_button_label" varchar DEFAULT 'Download Pitch Deck',
  	"version_hero_contact_button_label" varchar DEFAULT 'Talk to Our Team',
  	"version_round_show" boolean DEFAULT true,
  	"version_round_heading" varchar DEFAULT 'Our Current Round',
  	"version_round_subheading" varchar DEFAULT 'Key details at a glance',
  	"version_round_note" varchar DEFAULT 'Full details are in our pitch deck.',
  	"version_why_show" boolean DEFAULT true,
  	"version_why_eyebrow" varchar DEFAULT 'Why KeRaeva',
  	"version_why_heading" varchar DEFAULT 'A Platform That''s Already **Live**',
  	"version_why_body" varchar DEFAULT 'We''ve built and launched a working product for healthcare professionals and the organizations that hire them. Here''s what it does today.',
  	"version_contact_heading" varchar DEFAULT 'Interested in Investing?
  Let''s **Talk**',
  	"version_contact_body" varchar DEFAULT 'Tell us a little about yourself and your fund, and our founders will get back to you by email. Prefer to read first? Download our pitch deck.',
  	"version_contact_email_label" varchar DEFAULT 'Email',
  	"version_contact_phone_label" varchar DEFAULT 'Phone Number',
  	"version_contact_location_label" varchar DEFAULT 'Location',
  	"version_deck_deck_file_id" integer,
  	"version_deck_title" varchar DEFAULT 'KeRaeva Pitch Deck',
  	"version_deck_description" varchar DEFAULT 'PDF · Our product, market and plans',
  	"version_deck_button_label" varchar DEFAULT 'Download',
  	"version_deck_gate_heading" varchar DEFAULT 'Get the pitch deck',
  	"version_deck_gate_body" varchar DEFAULT 'Tell us who you are and your download will start right away.',
  	"version_deck_gate_submit_label" varchar DEFAULT 'Download Pitch Deck',
  	"version_deck_downloading_label" varchar DEFAULT 'Preparing your download...',
  	"version_deck_ready_message" varchar DEFAULT 'Thank you. Your download has started.',
  	"version_deck_download_again_label" varchar DEFAULT 'Download again',
  	"version_form_name_label" varchar DEFAULT 'Full Name',
  	"version_form_name_placeholder" varchar DEFAULT 'Your full name',
  	"version_form_email_label" varchar DEFAULT 'Email Address',
  	"version_form_email_placeholder" varchar DEFAULT 'you@yourfund.com',
  	"version_form_firm_label" varchar DEFAULT 'Firm or Company',
  	"version_form_firm_placeholder" varchar DEFAULT 'Fund, company or “Independent”',
  	"version_form_investor_type_label" varchar DEFAULT 'Investor Type',
  	"version_form_investor_type_placeholder" varchar DEFAULT 'Select one',
  	"version_form_cheque_size_label" varchar DEFAULT 'Typical Cheque Size',
  	"version_form_cheque_size_placeholder" varchar DEFAULT 'Select a range',
  	"version_form_phone_label" varchar DEFAULT 'Phone Number',
  	"version_form_phone_placeholder" varchar DEFAULT '(403) 555-0123',
  	"version_form_optional_label" varchar DEFAULT '(optional)',
  	"version_form_message_label" varchar DEFAULT 'Message',
  	"version_form_message_placeholder" varchar DEFAULT 'Tell us about your fund, your focus and what you''d like to know about KeRaeva.',
  	"version_form_deck_checkbox_label" varchar DEFAULT 'I''d also like the pitch deck',
  	"version_form_submit_label" varchar DEFAULT 'Send to Our Team',
  	"version_form_sending_label" varchar DEFAULT 'Sending...',
  	"version_form_success_message" varchar DEFAULT 'Thank you. Your message has been sent and our team will get back to you by email.',
  	"version_form_privacy_note" varchar DEFAULT 'We only use your details to reply to you.',
  	"version_form_privacy_link_label" varchar DEFAULT 'Privacy Policy',
  	"version_form_error_messages_name_required" varchar DEFAULT 'Please enter your name',
  	"version_form_error_messages_email_required" varchar DEFAULT 'Please enter your email',
  	"version_form_error_messages_email_invalid" varchar DEFAULT 'Please enter a valid email',
  	"version_form_error_messages_phone_invalid" varchar DEFAULT 'Please enter a valid phone number',
  	"version_form_error_messages_investor_type_required" varchar DEFAULT 'Please choose an investor type',
  	"version_form_error_messages_message_required" varchar DEFAULT 'Please enter a message',
  	"version_form_error_messages_message_too_short" varchar DEFAULT 'Message must be at least 10 characters',
  	"version__status" "enum__page_investors_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "documents_id" integer;
  ALTER TABLE "a_zlnvya" ADD CONSTRAINT "a_zlnvya_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_investors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_6kwm6q" ADD CONSTRAINT "a_6kwm6q_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_investors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_1iqhn8b" ADD CONSTRAINT "a_1iqhn8b_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_investors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_p7yf79" ADD CONSTRAINT "a_p7yf79_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_investors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_investors" ADD CONSTRAINT "page_investors_deck_deck_file_id_documents_id_fk" FOREIGN KEY ("deck_deck_file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_a_zlnvya_v" ADD CONSTRAINT "_a_zlnvya_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_investors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_6kwm6q_v" ADD CONSTRAINT "_a_6kwm6q_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_investors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1iqhn8b_v" ADD CONSTRAINT "_a_1iqhn8b_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_investors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_p7yf79_v" ADD CONSTRAINT "_a_p7yf79_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_investors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_investors_v" ADD CONSTRAINT "_page_investors_v_version_deck_deck_file_id_documents_id_fk" FOREIGN KEY ("version_deck_deck_file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "documents_filename_idx" ON "documents" USING btree ("filename");
  CREATE INDEX "a_zlnvya_order_idx" ON "a_zlnvya" USING btree ("_order");
  CREATE INDEX "a_zlnvya_parent_id_idx" ON "a_zlnvya" USING btree ("_parent_id");
  CREATE INDEX "a_6kwm6q_order_idx" ON "a_6kwm6q" USING btree ("_order");
  CREATE INDEX "a_6kwm6q_parent_id_idx" ON "a_6kwm6q" USING btree ("_parent_id");
  CREATE INDEX "a_1iqhn8b_order_idx" ON "a_1iqhn8b" USING btree ("_order");
  CREATE INDEX "a_1iqhn8b_parent_id_idx" ON "a_1iqhn8b" USING btree ("_parent_id");
  CREATE INDEX "a_p7yf79_order_idx" ON "a_p7yf79" USING btree ("_order");
  CREATE INDEX "a_p7yf79_parent_id_idx" ON "a_p7yf79" USING btree ("_parent_id");
  CREATE INDEX "page_investors_deck_deck_deck_file_idx" ON "page_investors" USING btree ("deck_deck_file_id");
  CREATE INDEX "page_investors__status_idx" ON "page_investors" USING btree ("_status");
  CREATE INDEX "_a_zlnvya_v_order_idx" ON "_a_zlnvya_v" USING btree ("_order");
  CREATE INDEX "_a_zlnvya_v_parent_id_idx" ON "_a_zlnvya_v" USING btree ("_parent_id");
  CREATE INDEX "_a_6kwm6q_v_order_idx" ON "_a_6kwm6q_v" USING btree ("_order");
  CREATE INDEX "_a_6kwm6q_v_parent_id_idx" ON "_a_6kwm6q_v" USING btree ("_parent_id");
  CREATE INDEX "_a_1iqhn8b_v_order_idx" ON "_a_1iqhn8b_v" USING btree ("_order");
  CREATE INDEX "_a_1iqhn8b_v_parent_id_idx" ON "_a_1iqhn8b_v" USING btree ("_parent_id");
  CREATE INDEX "_a_p7yf79_v_order_idx" ON "_a_p7yf79_v" USING btree ("_order");
  CREATE INDEX "_a_p7yf79_v_parent_id_idx" ON "_a_p7yf79_v" USING btree ("_parent_id");
  CREATE INDEX "_page_investors_v_version_deck_version_deck_deck_file_idx" ON "_page_investors_v" USING btree ("version_deck_deck_file_id");
  CREATE INDEX "_page_investors_v_version_version__status_idx" ON "_page_investors_v" USING btree ("version__status");
  CREATE INDEX "_page_investors_v_created_at_idx" ON "_page_investors_v" USING btree ("created_at");
  CREATE INDEX "_page_investors_v_updated_at_idx" ON "_page_investors_v" USING btree ("updated_at");
  CREATE INDEX "_page_investors_v_latest_idx" ON "_page_investors_v" USING btree ("latest");
  CREATE INDEX "_page_investors_v_autosave_idx" ON "_page_investors_v" USING btree ("autosave");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "documents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "a_zlnvya" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "a_6kwm6q" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "a_1iqhn8b" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "a_p7yf79" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "page_investors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_zlnvya_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_6kwm6q_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_1iqhn8b_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_p7yf79_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_page_investors_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "documents" CASCADE;
  DROP TABLE "a_zlnvya" CASCADE;
  DROP TABLE "a_6kwm6q" CASCADE;
  DROP TABLE "a_1iqhn8b" CASCADE;
  DROP TABLE "a_p7yf79" CASCADE;
  DROP TABLE "page_investors" CASCADE;
  DROP TABLE "_a_zlnvya_v" CASCADE;
  DROP TABLE "_a_6kwm6q_v" CASCADE;
  DROP TABLE "_a_1iqhn8b_v" CASCADE;
  DROP TABLE "_a_p7yf79_v" CASCADE;
  DROP TABLE "_page_investors_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_documents_fk";
  
  ALTER TABLE "form_submissions" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "public"."enum_submission_type";
  CREATE TYPE "public"."enum_submission_type" AS ENUM('contact', 'support', 'demo', 'newsletter');
  ALTER TABLE "form_submissions" ALTER COLUMN "type" SET DATA TYPE "public"."enum_submission_type" USING "type"::"public"."enum_submission_type";
  DROP INDEX "payload_locked_documents_rels_documents_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "documents_id";
  DROP TYPE "public"."e_1miejxl";
  DROP TYPE "public"."enum_page_investors_status";
  DROP TYPE "public"."enum__page_investors_v_version_status";`)
}
