import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "a_1ndlgq3" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Stage',
  	"value" varchar DEFAULT ''
  );
  
  CREATE TABLE "a_183lxa3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT 'Seed',
  	"status" varchar DEFAULT 'Now raising',
  	"current" boolean DEFAULT false
  );
  
  CREATE TABLE "_a_1ndlgq3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Stage',
  	"value" varchar DEFAULT '',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_a_183lxa3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT 'Seed',
  	"status" varchar DEFAULT 'Now raising',
  	"current" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  -- Carry the saved single round over as the Seed round, and add Series A (now raising).
  -- Published content (page_investors) and the latest saved version (_page_investors_v).
  DO $$
  DECLARE
    page record;
    ver record;
    seed_id varchar;
    series_id varchar;
    seed_v integer;
    series_v integer;
  BEGIN
    FOR page IN SELECT id FROM page_investors LOOP
      seed_id := substr(md5(random()::text || clock_timestamp()::text), 1, 24);
      series_id := substr(md5(random()::text || clock_timestamp()::text || 'a'), 1, 24);
      INSERT INTO a_183lxa3 (_order, _parent_id, id, name, status, current) VALUES (1, page.id, seed_id, 'Seed', '', false), (2, page.id, series_id, 'Series A', 'Now raising', true);
      INSERT INTO a_1ndlgq3 (_order, _parent_id, id, label, value)
        SELECT row_number() OVER (ORDER BY _order), seed_id, substr(md5(random()::text || id), 1, 24), label, value
        FROM a_zlnvya WHERE _parent_id = page.id AND NOT (lower(trim(label)) = 'stage' AND lower(trim(coalesce(value, ''))) IN ('seed', ''));
      INSERT INTO a_1ndlgq3 (_order, _parent_id, id, label, value) VALUES
        (1, series_id, substr(md5(random()::text || 'r'), 1, 24), 'Raising', ''),
        (2, series_id, substr(md5(random()::text || 'u'), 1, 24), 'Use of funds', ''),
        (3, series_id, substr(md5(random()::text || 'm'), 1, 24), 'Minimum cheque', '');
    END LOOP;
    UPDATE page_investors SET round_heading = 'Our Funding Rounds' WHERE round_heading = 'Our Current Round';

    FOR ver IN SELECT id FROM _page_investors_v WHERE latest = true LOOP
      INSERT INTO _a_183lxa3_v (_order, _parent_id, name, status, current, _uuid) VALUES (1, ver.id, 'Seed', '', false, substr(md5(random()::text), 1, 24)) RETURNING id INTO seed_v;
      INSERT INTO _a_183lxa3_v (_order, _parent_id, name, status, current, _uuid) VALUES (2, ver.id, 'Series A', 'Now raising', true, substr(md5(random()::text), 1, 24)) RETURNING id INTO series_v;
      INSERT INTO _a_1ndlgq3_v (_order, _parent_id, label, value, _uuid)
        SELECT row_number() OVER (ORDER BY _order), seed_v, label, value, substr(md5(random()::text || id::text), 1, 24)
        FROM _a_zlnvya_v WHERE _parent_id = ver.id AND NOT (lower(trim(label)) = 'stage' AND lower(trim(coalesce(value, ''))) IN ('seed', ''));
      INSERT INTO _a_1ndlgq3_v (_order, _parent_id, label, value, _uuid) VALUES
        (1, series_v, 'Raising', '', substr(md5(random()::text || 'r'), 1, 24)),
        (2, series_v, 'Use of funds', '', substr(md5(random()::text || 'u'), 1, 24)),
        (3, series_v, 'Minimum cheque', '', substr(md5(random()::text || 'm'), 1, 24));
    END LOOP;
    UPDATE _page_investors_v SET version_round_heading = 'Our Funding Rounds' WHERE latest = true AND version_round_heading = 'Our Current Round';
  END $$;
  ALTER TABLE "a_zlnvya" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_zlnvya_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "a_zlnvya" CASCADE;
  DROP TABLE "_a_zlnvya_v" CASCADE;
  ALTER TABLE "page_investors" ALTER COLUMN "round_heading" SET DEFAULT 'Our Funding Rounds';
  ALTER TABLE "_page_investors_v" ALTER COLUMN "version_round_heading" SET DEFAULT 'Our Funding Rounds';
  ALTER TABLE "page_investors" ADD COLUMN "round_previous_label" varchar DEFAULT 'Previous round';
  ALTER TABLE "page_investors" ADD COLUMN "round_next_label" varchar DEFAULT 'Next round';
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_round_previous_label" varchar DEFAULT 'Previous round';
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_round_next_label" varchar DEFAULT 'Next round';
  ALTER TABLE "a_1ndlgq3" ADD CONSTRAINT "a_1ndlgq3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."a_183lxa3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "a_183lxa3" ADD CONSTRAINT "a_183lxa3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_investors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_1ndlgq3_v" ADD CONSTRAINT "_a_1ndlgq3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_a_183lxa3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_183lxa3_v" ADD CONSTRAINT "_a_183lxa3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_investors_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "a_1ndlgq3_order_idx" ON "a_1ndlgq3" USING btree ("_order");
  CREATE INDEX "a_1ndlgq3_parent_id_idx" ON "a_1ndlgq3" USING btree ("_parent_id");
  CREATE INDEX "a_183lxa3_order_idx" ON "a_183lxa3" USING btree ("_order");
  CREATE INDEX "a_183lxa3_parent_id_idx" ON "a_183lxa3" USING btree ("_parent_id");
  CREATE INDEX "_a_1ndlgq3_v_order_idx" ON "_a_1ndlgq3_v" USING btree ("_order");
  CREATE INDEX "_a_1ndlgq3_v_parent_id_idx" ON "_a_1ndlgq3_v" USING btree ("_parent_id");
  CREATE INDEX "_a_183lxa3_v_order_idx" ON "_a_183lxa3_v" USING btree ("_order");
  CREATE INDEX "_a_183lxa3_v_parent_id_idx" ON "_a_183lxa3_v" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "a_zlnvya" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Stage',
  	"value" varchar DEFAULT ''
  );
  
  CREATE TABLE "_a_zlnvya_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Stage',
  	"value" varchar DEFAULT '',
  	"_uuid" varchar
  );
  
  ALTER TABLE "a_1ndlgq3" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "a_183lxa3" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_1ndlgq3_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_a_183lxa3_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "a_1ndlgq3" CASCADE;
  DROP TABLE "a_183lxa3" CASCADE;
  DROP TABLE "_a_1ndlgq3_v" CASCADE;
  DROP TABLE "_a_183lxa3_v" CASCADE;
  ALTER TABLE "page_investors" ALTER COLUMN "round_heading" SET DEFAULT 'Our Current Round';
  ALTER TABLE "_page_investors_v" ALTER COLUMN "version_round_heading" SET DEFAULT 'Our Current Round';
  ALTER TABLE "a_zlnvya" ADD CONSTRAINT "a_zlnvya_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_investors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_a_zlnvya_v" ADD CONSTRAINT "_a_zlnvya_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_investors_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "a_zlnvya_order_idx" ON "a_zlnvya" USING btree ("_order");
  CREATE INDEX "a_zlnvya_parent_id_idx" ON "a_zlnvya" USING btree ("_parent_id");
  CREATE INDEX "_a_zlnvya_v_order_idx" ON "_a_zlnvya_v" USING btree ("_order");
  CREATE INDEX "_a_zlnvya_v_parent_id_idx" ON "_a_zlnvya_v" USING btree ("_parent_id");
  ALTER TABLE "page_investors" DROP COLUMN "round_previous_label";
  ALTER TABLE "page_investors" DROP COLUMN "round_next_label";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_round_previous_label";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_round_next_label";`)
}
