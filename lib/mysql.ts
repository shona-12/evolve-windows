import { createPool, type Pool } from "mysql2/promise";

declare global {
  var evolveMysqlPool: Pool | undefined;
}

export function getMySqlPool() {
  const host = process.env.DB_HOST?.trim();
  const user = process.env.DB_USER?.trim();
  const password = process.env.DB_PASSWORD;
  const database = process.env.DB_NAME?.trim();
  const port = Number(process.env.DB_PORT || 3306);

  if (!host || !user || !password || !database) {
    throw new Error("DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME are required");
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("DB_PORT must be a valid TCP port");
  }

  if (!globalThis.evolveMysqlPool) {
    globalThis.evolveMysqlPool = createPool({
      host,
      port,
      user,
      password,
      database,
      waitForConnections: true,
      connectionLimit: 5,
      maxIdle: 5,
      idleTimeout: 60_000,
      queueLimit: 0,
      enableKeepAlive: true,
      supportBigNumbers: true,
      bigNumberStrings: true,
      ssl:
        process.env.DB_SSL === "true"
          ? { rejectUnauthorized: true }
          : undefined,
    });
  }

  return globalThis.evolveMysqlPool;
}
