export interface AppEnv {
  port: number;
  databasePath: string;
}

export function loadEnv(source: NodeJS.ProcessEnv = process.env): AppEnv {
  const port = Number(source.PORT ?? 3000);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(`Invalid PORT: ${source.PORT}`);
  }
  return {
    port,
    databasePath: source.DATABASE_PATH ?? "data/app.db",
  };
}
