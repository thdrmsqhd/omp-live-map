import type { Database } from "./database";

export interface Migration {
  version: number;
  name: string;
  up: string;
}

// Append-only. Never edit a migration that has already shipped; add a new one.
export const migrations: Migration[] = [
  {
    version: 1,
    name: "init",
    up: `
      CREATE TABLE IF NOT EXISTS schema_notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        body TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      );
    `,
  },
];

export function runMigrations(db: Database, list: Migration[] = migrations): number {
  const current = (db.prepare("PRAGMA user_version").get() as { user_version: number }).user_version;
  const pending = list.filter((m) => m.version > current).sort((a, b) => a.version - b.version);
  for (const m of pending) {
    db.exec("BEGIN IMMEDIATE");
    try {
      db.exec(m.up);
      db.exec(`PRAGMA user_version = ${m.version}`);
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw new Error(`Migration ${m.version} (${m.name}) failed: ${(err as Error).message}`);
    }
  }
  return pending.length;
}
