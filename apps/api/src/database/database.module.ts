import { Global, Inject, Module, OnApplicationShutdown } from "@nestjs/common";
import { loadEnv } from "../config/env";
import { Database, openDatabase } from "./database";
import { runMigrations } from "./migrations";

export const DATABASE = Symbol("DATABASE");

@Global()
@Module({
  providers: [
    {
      provide: DATABASE,
      useFactory: (): Database => {
        const db = openDatabase(loadEnv().databasePath);
        runMigrations(db);
        return db;
      },
    },
  ],
  exports: [DATABASE],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  onApplicationShutdown(): void {
    this.db.close();
  }
}
