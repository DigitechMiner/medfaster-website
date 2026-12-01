import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Data only: adds "Investors" (/investors) after "Careers" in the footer's Company
// column of the saved Header & Footer, in both the published content and its
// latest version (so the admin editor shows it too). Skips any column that
// already links to /investors. Footer columns = a_1gvytli, their links = a_9756hx.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
DO $$
DECLARE
  col record;
  vcol record;
  new_id varchar := substr(md5(random()::text || clock_timestamp()::text), 1, 24);
  pos integer;
BEGIN
  -- Published content
  FOR col IN SELECT id FROM a_1gvytli WHERE lower(trim(title)) = 'company' LOOP
    CONTINUE WHEN EXISTS (SELECT 1 FROM a_9756hx WHERE _parent_id = col.id AND trim(link) = '/investors');
    SELECT _order + 1 INTO pos FROM a_9756hx WHERE _parent_id = col.id AND trim(link) = '/careers' ORDER BY _order LIMIT 1;
    IF pos IS NULL THEN
      SELECT coalesce(max(_order), 0) + 1 INTO pos FROM a_9756hx WHERE _parent_id = col.id;
    END IF;
    UPDATE a_9756hx SET _order = _order + 1 WHERE _parent_id = col.id AND _order >= pos;
    INSERT INTO a_9756hx (_order, _parent_id, id, label, link) VALUES (pos, col.id, new_id, 'Investors', '/investors');
  END LOOP;

  -- Latest saved version, which the admin editor opens
  FOR vcol IN
    SELECT c.id FROM _a_1gvytli_v c JOIN _header_footer_v v ON v.id = c._parent_id
    WHERE v.latest = true AND lower(trim(c.title)) = 'company'
  LOOP
    CONTINUE WHEN EXISTS (SELECT 1 FROM _a_9756hx_v WHERE _parent_id = vcol.id AND trim(link) = '/investors');
    pos := NULL;
    SELECT _order + 1 INTO pos FROM _a_9756hx_v WHERE _parent_id = vcol.id AND trim(link) = '/careers' ORDER BY _order LIMIT 1;
    IF pos IS NULL THEN
      SELECT coalesce(max(_order), 0) + 1 INTO pos FROM _a_9756hx_v WHERE _parent_id = vcol.id;
    END IF;
    UPDATE _a_9756hx_v SET _order = _order + 1 WHERE _parent_id = vcol.id AND _order >= pos;
    INSERT INTO _a_9756hx_v (_order, _parent_id, label, link, _uuid) VALUES (pos, vcol.id, 'Investors', '/investors', new_id);
  END LOOP;
END $$;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DELETE FROM a_9756hx WHERE label = 'Investors' AND link = '/investors';
  DELETE FROM _a_9756hx_v WHERE label = 'Investors' AND link = '/investors';
  `)
}
