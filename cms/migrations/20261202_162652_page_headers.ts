import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "a_1y0bmzi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Request a Demo',
  	"link" varchar DEFAULT '#request-demo'
  );
  
  CREATE TABLE "_a_1y0bmzi_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Request a Demo',
  	"link" varchar DEFAULT '#request-demo',
  	"_uuid" varchar
  );
  
  CREATE TABLE "a_1om3okf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Contact Our Team',
  	"link" varchar DEFAULT '#investor-contact'
  );
  
  CREATE TABLE "_a_1om3okf_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Contact Our Team',
  	"link" varchar DEFAULT '#investor-contact',
  	"_uuid" varchar
  );
  
  CREATE TABLE "a_1ig9kwf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Report an Issue',
  	"link" varchar DEFAULT '#report-issue'
  );
  
  CREATE TABLE "_a_1ig9kwf_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Report an Issue',
  	"link" varchar DEFAULT '#report-issue',
  	"_uuid" varchar
  );
  
  CREATE TABLE "a_1dud0af" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'About KeRaeva',
  	"link" varchar DEFAULT '/about'
  );
  
  CREATE TABLE "_a_1dud0af_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'About KeRaeva',
  	"link" varchar DEFAULT '/about',
  	"_uuid" varchar
  );
  
  CREATE TABLE "a_175nia5" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Meet Our Team',
  	"link" varchar DEFAULT '/our-team'
  );
  
  CREATE TABLE "_a_175nia5_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Meet Our Team',
  	"link" varchar DEFAULT '/our-team',
  	"_uuid" varchar
  );
  
  CREATE TABLE "a_hioeyk" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'About KeRaeva',
  	"link" varchar DEFAULT '/about'
  );
  
  CREATE TABLE "_a_hioeyk_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'About KeRaeva',
  	"link" varchar DEFAULT '/about',
  	"_uuid" varchar
  );
  
  ALTER TABLE "page_contact" ADD COLUMN "page_header_eyebrow" varchar DEFAULT 'Get in Touch';
  ALTER TABLE "page_contact" ADD COLUMN "page_header_intro" varchar DEFAULT 'Questions about KeRaeva, a demo for your organization or a partnership? Send us a message and our team will get back to you.';
  ALTER TABLE "page_contact" ADD COLUMN "page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "_page_contact_v" ADD COLUMN "version_page_header_eyebrow" varchar DEFAULT 'Get in Touch';
  ALTER TABLE "_page_contact_v" ADD COLUMN "version_page_header_intro" varchar DEFAULT 'Questions about KeRaeva, a demo for your organization or a partnership? Send us a message and our team will get back to you.';
  ALTER TABLE "_page_contact_v" ADD COLUMN "version_page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "page_investors" ADD COLUMN "page_header_eyebrow" varchar DEFAULT 'Investor Relations';
  ALTER TABLE "page_investors" ADD COLUMN "page_header_intro" varchar DEFAULT 'Learn about KeRaeva''s funding rounds and start a conversation with our team.';
  ALTER TABLE "page_investors" ADD COLUMN "page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_page_header_eyebrow" varchar DEFAULT 'Investor Relations';
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_page_header_intro" varchar DEFAULT 'Learn about KeRaeva''s funding rounds and start a conversation with our team.';
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "page_support" ADD COLUMN "page_header_eyebrow" varchar DEFAULT 'Help Centre';
  ALTER TABLE "page_support" ADD COLUMN "page_header_intro" varchar DEFAULT 'Get help with your KeRaeva account, the app, jobs, shifts and payments.';
  ALTER TABLE "page_support" ADD COLUMN "page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "_page_support_v" ADD COLUMN "version_page_header_eyebrow" varchar DEFAULT 'Help Centre';
  ALTER TABLE "_page_support_v" ADD COLUMN "version_page_header_intro" varchar DEFAULT 'Get help with your KeRaeva account, the app, jobs, shifts and payments.';
  ALTER TABLE "_page_support_v" ADD COLUMN "version_page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "page_careers" ADD COLUMN "page_header_eyebrow" varchar DEFAULT 'Join the Team';
  ALTER TABLE "page_careers" ADD COLUMN "page_header_intro" varchar DEFAULT 'Help us build better healthcare staffing across Canada. See our open roles below.';
  ALTER TABLE "page_careers" ADD COLUMN "page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "_page_careers_v" ADD COLUMN "version_page_header_eyebrow" varchar DEFAULT 'Join the Team';
  ALTER TABLE "_page_careers_v" ADD COLUMN "version_page_header_intro" varchar DEFAULT 'Help us build better healthcare staffing across Canada. See our open roles below.';
  ALTER TABLE "_page_careers_v" ADD COLUMN "version_page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "page_about" ADD COLUMN "page_header_eyebrow" varchar DEFAULT 'Our Story';
  ALTER TABLE "page_about" ADD COLUMN "page_header_intro" varchar DEFAULT 'The people, mission and journey behind KeRaeva, the AI-powered healthcare workforce platform for Canada.';
  ALTER TABLE "page_about" ADD COLUMN "page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "_page_about_v" ADD COLUMN "version_page_header_eyebrow" varchar DEFAULT 'Our Story';
  ALTER TABLE "_page_about_v" ADD COLUMN "version_page_header_intro" varchar DEFAULT 'The people, mission and journey behind KeRaeva, the AI-powered healthcare workforce platform for Canada.';
  ALTER TABLE "_page_about_v" ADD COLUMN "version_page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "page_our_team" ADD COLUMN "page_header_eyebrow" varchar DEFAULT 'Meet the Team';
  ALTER TABLE "page_our_team" ADD COLUMN "page_header_intro" varchar DEFAULT 'The people building KeRaeva''s product, platform and partnerships.';
  ALTER TABLE "page_our_team" ADD COLUMN "page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "_page_our_team_v" ADD COLUMN "version_page_header_eyebrow" varchar DEFAULT 'Meet the Team';
  ALTER TABLE "_page_our_team_v" ADD COLUMN "version_page_header_intro" varchar DEFAULT 'The people building KeRaeva''s product, platform and partnerships.';
  ALTER TABLE "_page_our_team_v" ADD COLUMN "version_page_header_links_heading" varchar DEFAULT 'Quick links';
  ALTER TABLE "a_1y0bmzi" ADD CONSTRAINT "a_1y0bmzi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1y0bmzi_v" ADD CONSTRAINT "_a_1y0bmzi_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_contact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_1om3okf" ADD CONSTRAINT "a_1om3okf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_investors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1om3okf_v" ADD CONSTRAINT "_a_1om3okf_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_investors_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_1ig9kwf" ADD CONSTRAINT "a_1ig9kwf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1ig9kwf_v" ADD CONSTRAINT "_a_1ig9kwf_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_support_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_1dud0af" ADD CONSTRAINT "a_1dud0af_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_careers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1dud0af_v" ADD CONSTRAINT "_a_1dud0af_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_175nia5" ADD CONSTRAINT "a_175nia5_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_175nia5_v" ADD CONSTRAINT "_a_175nia5_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_hioeyk" ADD CONSTRAINT "a_hioeyk_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_our_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_hioeyk_v" ADD CONSTRAINT "_a_hioeyk_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_our_team_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "a_1y0bmzi_order_idx" ON "a_1y0bmzi" USING btree ("_order");
  CREATE INDEX "a_1y0bmzi_parent_id_idx" ON "a_1y0bmzi" USING btree ("_parent_id");
  CREATE INDEX "_a_1y0bmzi_v_order_idx" ON "_a_1y0bmzi_v" USING btree ("_order");
  CREATE INDEX "_a_1y0bmzi_v_parent_id_idx" ON "_a_1y0bmzi_v" USING btree ("_parent_id");
  CREATE INDEX "a_1om3okf_order_idx" ON "a_1om3okf" USING btree ("_order");
  CREATE INDEX "a_1om3okf_parent_id_idx" ON "a_1om3okf" USING btree ("_parent_id");
  CREATE INDEX "_a_1om3okf_v_order_idx" ON "_a_1om3okf_v" USING btree ("_order");
  CREATE INDEX "_a_1om3okf_v_parent_id_idx" ON "_a_1om3okf_v" USING btree ("_parent_id");
  CREATE INDEX "a_1ig9kwf_order_idx" ON "a_1ig9kwf" USING btree ("_order");
  CREATE INDEX "a_1ig9kwf_parent_id_idx" ON "a_1ig9kwf" USING btree ("_parent_id");
  CREATE INDEX "_a_1ig9kwf_v_order_idx" ON "_a_1ig9kwf_v" USING btree ("_order");
  CREATE INDEX "_a_1ig9kwf_v_parent_id_idx" ON "_a_1ig9kwf_v" USING btree ("_parent_id");
  CREATE INDEX "a_1dud0af_order_idx" ON "a_1dud0af" USING btree ("_order");
  CREATE INDEX "a_1dud0af_parent_id_idx" ON "a_1dud0af" USING btree ("_parent_id");
  CREATE INDEX "_a_1dud0af_v_order_idx" ON "_a_1dud0af_v" USING btree ("_order");
  CREATE INDEX "_a_1dud0af_v_parent_id_idx" ON "_a_1dud0af_v" USING btree ("_parent_id");
  CREATE INDEX "a_175nia5_order_idx" ON "a_175nia5" USING btree ("_order");
  CREATE INDEX "a_175nia5_parent_id_idx" ON "a_175nia5" USING btree ("_parent_id");
  CREATE INDEX "_a_175nia5_v_order_idx" ON "_a_175nia5_v" USING btree ("_order");
  CREATE INDEX "_a_175nia5_v_parent_id_idx" ON "_a_175nia5_v" USING btree ("_parent_id");
  CREATE INDEX "a_hioeyk_order_idx" ON "a_hioeyk" USING btree ("_order");
  CREATE INDEX "a_hioeyk_parent_id_idx" ON "a_hioeyk" USING btree ("_parent_id");
  CREATE INDEX "_a_hioeyk_v_order_idx" ON "_a_hioeyk_v" USING btree ("_order");
  CREATE INDEX "_a_hioeyk_v_parent_id_idx" ON "_a_hioeyk_v" USING btree ("_parent_id");
  -- Pages saved before this change: add the default quick links (published page and latest draft)
  INSERT INTO "a_1y0bmzi" ("_order", "_parent_id", "id", "label", "link")
    SELECT d.n, p.id, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24), d.label, d.link
    FROM "page_contact" p CROSS JOIN (VALUES (1, 'Request a Demo', '#request-demo'), (2, 'Get Support', '/support'), (3, 'Read the FAQs', '/support#faq')) AS d(n, label, link)
    WHERE NOT EXISTS (SELECT 1 FROM "a_1y0bmzi" x WHERE x."_parent_id" = p.id);
  INSERT INTO "_a_1y0bmzi_v" ("_order", "_parent_id", "label", "link", "_uuid")
    SELECT d.n, v.id, d.label, d.link, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24)
    FROM "_page_contact_v" v CROSS JOIN (VALUES (1, 'Request a Demo', '#request-demo'), (2, 'Get Support', '/support'), (3, 'Read the FAQs', '/support#faq')) AS d(n, label, link)
    WHERE v.latest = true AND NOT EXISTS (SELECT 1 FROM "_a_1y0bmzi_v" x WHERE x."_parent_id" = v.id);
  INSERT INTO "a_1om3okf" ("_order", "_parent_id", "id", "label", "link")
    SELECT d.n, p.id, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24), d.label, d.link
    FROM "page_investors" p CROSS JOIN (VALUES (1, 'Contact Our Team', '#investor-contact'), (2, 'About KeRaeva', '/about'), (3, 'Meet Our Team', '/our-team'), (4, 'Read Our Blog', '/blog')) AS d(n, label, link)
    WHERE NOT EXISTS (SELECT 1 FROM "a_1om3okf" x WHERE x."_parent_id" = p.id);
  INSERT INTO "_a_1om3okf_v" ("_order", "_parent_id", "label", "link", "_uuid")
    SELECT d.n, v.id, d.label, d.link, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24)
    FROM "_page_investors_v" v CROSS JOIN (VALUES (1, 'Contact Our Team', '#investor-contact'), (2, 'About KeRaeva', '/about'), (3, 'Meet Our Team', '/our-team'), (4, 'Read Our Blog', '/blog')) AS d(n, label, link)
    WHERE v.latest = true AND NOT EXISTS (SELECT 1 FROM "_a_1om3okf_v" x WHERE x."_parent_id" = v.id);
  INSERT INTO "a_1ig9kwf" ("_order", "_parent_id", "id", "label", "link")
    SELECT d.n, p.id, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24), d.label, d.link
    FROM "page_support" p CROSS JOIN (VALUES (1, 'Report an Issue', '#report-issue'), (2, 'Read the FAQs', '#faq'), (3, 'Contact Us', '/contact-us')) AS d(n, label, link)
    WHERE NOT EXISTS (SELECT 1 FROM "a_1ig9kwf" x WHERE x."_parent_id" = p.id);
  INSERT INTO "_a_1ig9kwf_v" ("_order", "_parent_id", "label", "link", "_uuid")
    SELECT d.n, v.id, d.label, d.link, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24)
    FROM "_page_support_v" v CROSS JOIN (VALUES (1, 'Report an Issue', '#report-issue'), (2, 'Read the FAQs', '#faq'), (3, 'Contact Us', '/contact-us')) AS d(n, label, link)
    WHERE v.latest = true AND NOT EXISTS (SELECT 1 FROM "_a_1ig9kwf_v" x WHERE x."_parent_id" = v.id);
  INSERT INTO "a_1dud0af" ("_order", "_parent_id", "id", "label", "link")
    SELECT d.n, p.id, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24), d.label, d.link
    FROM "page_careers" p CROSS JOIN (VALUES (1, 'About KeRaeva', '/about'), (2, 'Meet Our Team', '/our-team'), (3, 'Contact Us', '/contact-us'), (4, 'Read Our Blog', '/blog')) AS d(n, label, link)
    WHERE NOT EXISTS (SELECT 1 FROM "a_1dud0af" x WHERE x."_parent_id" = p.id);
  INSERT INTO "_a_1dud0af_v" ("_order", "_parent_id", "label", "link", "_uuid")
    SELECT d.n, v.id, d.label, d.link, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24)
    FROM "_page_careers_v" v CROSS JOIN (VALUES (1, 'About KeRaeva', '/about'), (2, 'Meet Our Team', '/our-team'), (3, 'Contact Us', '/contact-us'), (4, 'Read Our Blog', '/blog')) AS d(n, label, link)
    WHERE v.latest = true AND NOT EXISTS (SELECT 1 FROM "_a_1dud0af_v" x WHERE x."_parent_id" = v.id);
  INSERT INTO "a_175nia5" ("_order", "_parent_id", "id", "label", "link")
    SELECT d.n, p.id, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24), d.label, d.link
    FROM "page_about" p CROSS JOIN (VALUES (1, 'Meet Our Team', '/our-team'), (2, 'Careers', '/careers'), (3, 'Investors', '/investors'), (4, 'Contact Us', '/contact-us')) AS d(n, label, link)
    WHERE NOT EXISTS (SELECT 1 FROM "a_175nia5" x WHERE x."_parent_id" = p.id);
  INSERT INTO "_a_175nia5_v" ("_order", "_parent_id", "label", "link", "_uuid")
    SELECT d.n, v.id, d.label, d.link, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24)
    FROM "_page_about_v" v CROSS JOIN (VALUES (1, 'Meet Our Team', '/our-team'), (2, 'Careers', '/careers'), (3, 'Investors', '/investors'), (4, 'Contact Us', '/contact-us')) AS d(n, label, link)
    WHERE v.latest = true AND NOT EXISTS (SELECT 1 FROM "_a_175nia5_v" x WHERE x."_parent_id" = v.id);
  INSERT INTO "a_hioeyk" ("_order", "_parent_id", "id", "label", "link")
    SELECT d.n, p.id, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24), d.label, d.link
    FROM "page_our_team" p CROSS JOIN (VALUES (1, 'About KeRaeva', '/about'), (2, 'Careers', '/careers'), (3, 'Contact Us', '/contact-us')) AS d(n, label, link)
    WHERE NOT EXISTS (SELECT 1 FROM "a_hioeyk" x WHERE x."_parent_id" = p.id);
  INSERT INTO "_a_hioeyk_v" ("_order", "_parent_id", "label", "link", "_uuid")
    SELECT d.n, v.id, d.label, d.link, substr(md5(random()::text || clock_timestamp()::text || d.n), 1, 24)
    FROM "_page_our_team_v" v CROSS JOIN (VALUES (1, 'About KeRaeva', '/about'), (2, 'Careers', '/careers'), (3, 'Contact Us', '/contact-us')) AS d(n, label, link)
    WHERE v.latest = true AND NOT EXISTS (SELECT 1 FROM "_a_hioeyk_v" x WHERE x."_parent_id" = v.id);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "a_1y0bmzi" CASCADE;
  DROP TABLE "_a_1y0bmzi_v" CASCADE;
  DROP TABLE "a_1om3okf" CASCADE;
  DROP TABLE "_a_1om3okf_v" CASCADE;
  DROP TABLE "a_1ig9kwf" CASCADE;
  DROP TABLE "_a_1ig9kwf_v" CASCADE;
  DROP TABLE "a_1dud0af" CASCADE;
  DROP TABLE "_a_1dud0af_v" CASCADE;
  DROP TABLE "a_175nia5" CASCADE;
  DROP TABLE "_a_175nia5_v" CASCADE;
  DROP TABLE "a_hioeyk" CASCADE;
  DROP TABLE "_a_hioeyk_v" CASCADE;
  ALTER TABLE "page_contact" DROP COLUMN "page_header_eyebrow";
  ALTER TABLE "page_contact" DROP COLUMN "page_header_intro";
  ALTER TABLE "page_contact" DROP COLUMN "page_header_links_heading";
  ALTER TABLE "_page_contact_v" DROP COLUMN "version_page_header_eyebrow";
  ALTER TABLE "_page_contact_v" DROP COLUMN "version_page_header_intro";
  ALTER TABLE "_page_contact_v" DROP COLUMN "version_page_header_links_heading";
  ALTER TABLE "page_investors" DROP COLUMN "page_header_eyebrow";
  ALTER TABLE "page_investors" DROP COLUMN "page_header_intro";
  ALTER TABLE "page_investors" DROP COLUMN "page_header_links_heading";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_page_header_eyebrow";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_page_header_intro";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_page_header_links_heading";
  ALTER TABLE "page_support" DROP COLUMN "page_header_eyebrow";
  ALTER TABLE "page_support" DROP COLUMN "page_header_intro";
  ALTER TABLE "page_support" DROP COLUMN "page_header_links_heading";
  ALTER TABLE "_page_support_v" DROP COLUMN "version_page_header_eyebrow";
  ALTER TABLE "_page_support_v" DROP COLUMN "version_page_header_intro";
  ALTER TABLE "_page_support_v" DROP COLUMN "version_page_header_links_heading";
  ALTER TABLE "page_careers" DROP COLUMN "page_header_eyebrow";
  ALTER TABLE "page_careers" DROP COLUMN "page_header_intro";
  ALTER TABLE "page_careers" DROP COLUMN "page_header_links_heading";
  ALTER TABLE "_page_careers_v" DROP COLUMN "version_page_header_eyebrow";
  ALTER TABLE "_page_careers_v" DROP COLUMN "version_page_header_intro";
  ALTER TABLE "_page_careers_v" DROP COLUMN "version_page_header_links_heading";
  ALTER TABLE "page_about" DROP COLUMN "page_header_eyebrow";
  ALTER TABLE "page_about" DROP COLUMN "page_header_intro";
  ALTER TABLE "page_about" DROP COLUMN "page_header_links_heading";
  ALTER TABLE "_page_about_v" DROP COLUMN "version_page_header_eyebrow";
  ALTER TABLE "_page_about_v" DROP COLUMN "version_page_header_intro";
  ALTER TABLE "_page_about_v" DROP COLUMN "version_page_header_links_heading";
  ALTER TABLE "page_our_team" DROP COLUMN "page_header_eyebrow";
  ALTER TABLE "page_our_team" DROP COLUMN "page_header_intro";
  ALTER TABLE "page_our_team" DROP COLUMN "page_header_links_heading";
  ALTER TABLE "_page_our_team_v" DROP COLUMN "version_page_header_eyebrow";
  ALTER TABLE "_page_our_team_v" DROP COLUMN "version_page_header_intro";
  ALTER TABLE "_page_our_team_v" DROP COLUMN "version_page_header_links_heading";`)
}
