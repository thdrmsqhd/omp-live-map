import { loadEnv } from "../config/env";
import { openDatabase } from "./database";
import { runMigrations } from "./migrations";

const db = openDatabase(loadEnv().databasePath);
const applied = runMigrations(db);
console.log(`applied ${applied} migration(s)`);
db.close();
