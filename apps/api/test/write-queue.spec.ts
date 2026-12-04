import { openDatabase } from "../src/database/database";
import { runMigrations } from "../src/database/migrations";
import { WriteQueue } from "../src/database/write-queue";

describe("WriteQueue", () => {
  it("commits on success and rolls back on error", () => {
    const db = openDatabase(":memory:");
    runMigrations(db);
    const q = new WriteQueue(db);
    q.write((d) => d.prepare("INSERT INTO schema_notes (body) VALUES (?)").run("a"));
    expect(() =>
      q.write((d) => {
        d.prepare("INSERT INTO schema_notes (body) VALUES (?)").run("b");
        throw new Error("boom");
      }),
    ).toThrow("boom");
    const rows = q.read((d) => d.prepare("SELECT body FROM schema_notes").all());
    expect(rows).toEqual([{ body: "a" }]);
    db.close();
  });
});
