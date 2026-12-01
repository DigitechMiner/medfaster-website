import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_popups" ADD COLUMN "series_a_show" boolean DEFAULT true;
  ALTER TABLE "page_popups" ADD COLUMN "series_a_delay_seconds" numeric DEFAULT 4;
  ALTER TABLE "page_popups" ADD COLUMN "series_a_badge" varchar DEFAULT 'Now raising';
  ALTER TABLE "page_popups" ADD COLUMN "series_a_heading" varchar DEFAULT 'Our Series A Is **Open**';
  ALTER TABLE "page_popups" ADD COLUMN "series_a_body" varchar DEFAULT 'KeRaeva is raising its Series A to grow our team, our reach and our product across Canada. If you''re interested in investing, we''d love to hear from you.';
  ALTER TABLE "page_popups" ADD COLUMN "series_a_show_round_details" boolean DEFAULT true;
  ALTER TABLE "page_popups" ADD COLUMN "series_a_primary_button_label" varchar DEFAULT 'Learn More & Invest';
  ALTER TABLE "page_popups" ADD COLUMN "series_a_primary_button_link" varchar DEFAULT '/investors';
  ALTER TABLE "page_popups" ADD COLUMN "series_a_dismiss_label" varchar DEFAULT 'Maybe later';
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_show" boolean DEFAULT true;
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_delay_seconds" numeric DEFAULT 4;
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_badge" varchar DEFAULT 'Now raising';
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_heading" varchar DEFAULT 'Our Series A Is **Open**';
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_body" varchar DEFAULT 'KeRaeva is raising its Series A to grow our team, our reach and our product across Canada. If you''re interested in investing, we''d love to hear from you.';
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_show_round_details" boolean DEFAULT true;
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_primary_button_label" varchar DEFAULT 'Learn More & Invest';
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_primary_button_link" varchar DEFAULT '/investors';
  ALTER TABLE "_page_popups_v" ADD COLUMN "version_series_a_dismiss_label" varchar DEFAULT 'Maybe later';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_popups" DROP COLUMN "series_a_show";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_delay_seconds";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_badge";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_heading";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_body";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_show_round_details";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_primary_button_label";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_primary_button_link";
  ALTER TABLE "page_popups" DROP COLUMN "series_a_dismiss_label";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_show";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_delay_seconds";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_badge";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_heading";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_body";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_show_round_details";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_primary_button_label";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_primary_button_link";
  ALTER TABLE "_page_popups_v" DROP COLUMN "version_series_a_dismiss_label";`)
}
