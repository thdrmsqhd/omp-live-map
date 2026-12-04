import { Inject, Injectable } from "@nestjs/common";
import { DATABASE } from "./database.module";
import type { Database } from "./database";

/**
 * Every write goes through here. node:sqlite is synchronous, so each callback
 * runs to completion before another starts; BEGIN IMMEDIATE takes the write
 * lock up front so a second process waits (busy_timeout) instead of failing mid-transaction.
 */
@Injectable()
export class WriteQueue {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  write<T>(fn: (db: Database) => T): T {
    this.db.exec("BEGIN IMMEDIATE");
    try {
      const result = fn(this.db);
      this.db.exec("COMMIT");
      return result;
    } catch (err) {
      this.db.exec("ROLLBACK");
      throw err;
    }
  }

  read<T>(fn: (db: Database) => T): T {
    return fn(this.db);
  }
}
