import { openDatabase } from "../src/database/database";
import { runMigrations, Migration } from "../src/database/migrations";

describe("database", () => {
  it("enables WAL and runs migrations once", () => {
    const db = openDatabase(":memory:");
    const mode = db.prepare("PRAGMA journal_mode").get() as { journal_mode: string };
    expect(["wal", "memory"]).toContain(mode.journal_mode);
    expect(runMigrations(db)).toBe(1);
    expect(runMigrations(db)).toBe(0);
    db.close();
  });

  it("rolls back a failing migration", () => {
    const db = openDatabase(":memory:");
    const bad: Migration[] = [{ version: 1, name: "bad", up: "CREATE TABLE t(x); SELECT * FROM missing;" }];
    expect(() => runMigrations(db, bad)).toThrow(/Migration 1/);
    const v = db.prepare("PRAGMA user_version").get() as { user_version: number };
    expect(v.user_version).toBe(0);
    db.close();
  });
});
