import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "a_wj7xdq" ADD COLUMN "show_on_pages" varchar DEFAULT '';
  ALTER TABLE "_a_wj7xdq_v" ADD COLUMN "show_on_pages" varchar DEFAULT '';`)

  // Fundraising messages already saved (Series A, seed round) move to the investors page only,
  // so hospitals and nurses see what KeRaeva does first. Other messages keep showing everywhere.
  await db.execute(sql`
   UPDATE "a_wj7xdq" SET "show_on_pages" = '/investors, /investors-deck'
   WHERE "link" ILIKE '%investor%' OR "text" ~* '(series a|seed|fundrais|raising|raised|funding|investor)';
  UPDATE "_a_wj7xdq_v" SET "show_on_pages" = '/investors, /investors-deck'
   WHERE "link" ILIKE '%investor%' OR "text" ~* '(series a|seed|fundrais|raising|raised|funding|investor)';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "a_wj7xdq" DROP COLUMN "show_on_pages";
  ALTER TABLE "_a_wj7xdq_v" DROP COLUMN "show_on_pages";`)
}
