import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_professionals" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_professionals_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_organizations" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_organizations_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_contact" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_contact_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_investors" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_support" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_support_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_pricing" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_pricing_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_about" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_about_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_keraeva_ai" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_keraeva_ai_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_our_team" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_our_team_v" ADD COLUMN "version_page_address" varchar;
  ALTER TABLE "page_coming_soon" ADD COLUMN "page_address" varchar;
  ALTER TABLE "_page_coming_soon_v" ADD COLUMN "version_page_address" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_professionals" DROP COLUMN "page_address";
  ALTER TABLE "_page_professionals_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_organizations" DROP COLUMN "page_address";
  ALTER TABLE "_page_organizations_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_contact" DROP COLUMN "page_address";
  ALTER TABLE "_page_contact_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_investors" DROP COLUMN "page_address";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_support" DROP COLUMN "page_address";
  ALTER TABLE "_page_support_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_pricing" DROP COLUMN "page_address";
  ALTER TABLE "_page_pricing_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_about" DROP COLUMN "page_address";
  ALTER TABLE "_page_about_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_keraeva_ai" DROP COLUMN "page_address";
  ALTER TABLE "_page_keraeva_ai_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_our_team" DROP COLUMN "page_address";
  ALTER TABLE "_page_our_team_v" DROP COLUMN "version_page_address";
  ALTER TABLE "page_coming_soon" DROP COLUMN "page_address";
  ALTER TABLE "_page_coming_soon_v" DROP COLUMN "version_page_address";`)
}
