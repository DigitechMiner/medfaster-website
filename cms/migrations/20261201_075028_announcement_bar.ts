import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "a_wj7xdq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar DEFAULT 'We''re raising our Series A. Investors, let''s talk.',
  	"link_label" varchar DEFAULT 'Learn more',
  	"link" varchar DEFAULT '/investors'
  );
  
  CREATE TABLE "_a_wj7xdq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar DEFAULT 'We''re raising our Series A. Investors, let''s talk.',
  	"link_label" varchar DEFAULT 'Learn more',
  	"link" varchar DEFAULT '/investors',
  	"_uuid" varchar
  );
  
  ALTER TABLE "header_footer" ADD COLUMN "announcement_bar_show" boolean DEFAULT true;
  ALTER TABLE "header_footer" ADD COLUMN "announcement_bar_seconds_per_message" numeric DEFAULT 6;
  ALTER TABLE "header_footer" ADD COLUMN "announcement_bar_close_label" varchar DEFAULT 'Close announcement';
  ALTER TABLE "_header_footer_v" ADD COLUMN "version_announcement_bar_show" boolean DEFAULT true;
  ALTER TABLE "_header_footer_v" ADD COLUMN "version_announcement_bar_seconds_per_message" numeric DEFAULT 6;
  ALTER TABLE "_header_footer_v" ADD COLUMN "version_announcement_bar_close_label" varchar DEFAULT 'Close announcement';
  ALTER TABLE "a_wj7xdq" ADD CONSTRAINT "a_wj7xdq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_wj7xdq_v" ADD CONSTRAINT "_a_wj7xdq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "a_wj7xdq_order_idx" ON "a_wj7xdq" USING btree ("_order");
  CREATE INDEX "a_wj7xdq_parent_id_idx" ON "a_wj7xdq" USING btree ("_parent_id");
  CREATE INDEX "_a_wj7xdq_v_order_idx" ON "_a_wj7xdq_v" USING btree ("_order");
  CREATE INDEX "_a_wj7xdq_v_parent_id_idx" ON "_a_wj7xdq_v" USING btree ("_parent_id");
  -- Start the saved Header & Footer with the default announcement (published and latest version)
  INSERT INTO "a_wj7xdq" ("_order", "_parent_id", "id", "text", "link_label", "link")
    SELECT 1, hf.id, substr(md5(random()::text || hf.id::text), 1, 24), 'We''re raising our Series A. Investors, let''s talk.', 'Learn more', '/investors'
    FROM "header_footer" hf;
  INSERT INTO "_a_wj7xdq_v" ("_order", "_parent_id", "text", "link_label", "link", "_uuid")
    SELECT 1, v.id, 'We''re raising our Series A. Investors, let''s talk.', 'Learn more', '/investors', (SELECT a.id FROM "a_wj7xdq" a LIMIT 1)
    FROM "_header_footer_v" v WHERE v.latest = true;
`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "a_wj7xdq" CASCADE;
  DROP TABLE "_a_wj7xdq_v" CASCADE;
  ALTER TABLE "header_footer" DROP COLUMN "announcement_bar_show";
  ALTER TABLE "header_footer" DROP COLUMN "announcement_bar_seconds_per_message";
  ALTER TABLE "header_footer" DROP COLUMN "announcement_bar_close_label";
  ALTER TABLE "_header_footer_v" DROP COLUMN "version_announcement_bar_show";
  ALTER TABLE "_header_footer_v" DROP COLUMN "version_announcement_bar_seconds_per_message";
  ALTER TABLE "_header_footer_v" DROP COLUMN "version_announcement_bar_close_label";`)
}
