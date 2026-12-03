import { sql, type MigrateUpArgs } from "@payloadcms/db-postgres";

// `next build` runs several workers at once, and each one starts Payload and applies
// pending migrations. Without coordination two workers can run the same migration
// together and fail (e.g. "duplicate key ... pg_type_typname_nsp_index" on CREATE TABLE).
//
// Payload runs each migration inside its own transaction, so a transaction-scoped
// advisory lock makes the workers take turns. After waiting, a worker checks whether
// another worker already applied the migration and skips it if so.
const MIGRATION_LOCK_KEY = 7_203_114;

type Migration = { name: string; up: (args: MigrateUpArgs) => Promise<void>; down: (args: never) => Promise<void> };

export function withMigrationLock<T extends Migration>(migration: T): T {
  return {
    ...migration,
    up: async (args: MigrateUpArgs) => {
      await args.db.execute(sql`SELECT pg_advisory_xact_lock(${MIGRATION_LOCK_KEY})`);
      const rows = (result: unknown) => (result as { rows?: Record<string, unknown>[] }).rows ?? [];
      // (A brand-new database has no migrations table until the first migration creates it)
      const table = rows(await args.db.execute(sql`SELECT to_regclass('public.payload_migrations') IS NOT NULL AS "exists"`));
      const applied = table[0]?.exists
        ? rows(await args.db.execute(sql`SELECT 1 FROM "payload_migrations" WHERE "name" = ${migration.name} LIMIT 1`))
        : [];
      if (applied.length) {
        // Payload records the migration again after this returns, so drop the earlier record to keep one row
        await args.db.execute(sql`DELETE FROM "payload_migrations" WHERE "name" = ${migration.name}`);
        args.payload.logger.info(`Migration ${migration.name} was applied by another build worker; skipping`);
        return;
      }
      await migration.up(args);
    },
  };
}
