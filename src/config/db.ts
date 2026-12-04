import { Pool } from "pg";
import { env } from "./env.js";

export const pool = new Pool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.POSTGRES_USER,
  password: env.POSTGRES_PASSWORD,
  database: env.POSTGRES_DB,
  connectionTimeoutMillis: 3000,
});

pool.on("error", (error) => {
  console.error("Ideal PostgressSQL Connection failed: ", error.message);
});
