import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."e_1owfo7n" AS ENUM('green', 'orange', 'none');
  ALTER TABLE "a_wj7xdq" ADD COLUMN "dot" "e_1owfo7n" DEFAULT 'green';
  ALTER TABLE "_a_wj7xdq_v" ADD COLUMN "dot" "e_1owfo7n" DEFAULT 'green';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "a_wj7xdq" DROP COLUMN "dot";
  ALTER TABLE "_a_wj7xdq_v" DROP COLUMN "dot";
  DROP TYPE "public"."e_1owfo7n";`)
}
