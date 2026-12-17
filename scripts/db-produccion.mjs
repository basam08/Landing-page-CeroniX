// Aplica los cambios de tablas a la base de DATABASE_URL (la real, si .env.local apunta a ella).
//   npm run db:produccion
// Pide confirmación. Solo añade cosas: no borra tablas ni columnas.
import pg from "pg";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createInterface } from "node:readline/promises";

try {
  process.loadEnvFile(".env.local");
} catch {
  // sin .env.local
}
const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.error("Falta DATABASE_URL en .env.local.");
  process.exit(1);
}

console.log(`\nVas a cambiar las tablas de: ${new URL(url).host}`);
console.log("Antes, crea una copia (rama) de la base en Neon por si hay que volver atrás.\n");
const rl = createInterface({ input: process.stdin, output: process.stdout });
const answer = await rl.question("Escribe APLICAR para continuar: ");
rl.close();
if (answer.trim() !== "APLICAR") {
  console.log("Cancelado. No se ha tocado nada.");
  process.exit(0);
}

const client = new pg.Client({ connectionString: url });
await client.connect();
const { rows } = await client.query(
  "SELECT to_regclass('public.tasks') AS tasks, to_regclass('public._prisma_migrations') AS migrations"
);
await client.end();

const prisma = (...args) => {
  const r = spawnSync(process.execPath, ["node_modules/prisma/build/index.js", ...args], {
    stdio: "inherit",
    env: process.env,
  });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

// La base que ya tenía tablas del panel antiguo: se completa lo que le falte de la primera
// migración (todo es "IF NOT EXISTS") y se marca como hecha.
if (rows[0].tasks && !rows[0].migrations) {
  const old = new pg.Client({ connectionString: url });
  await old.connect();
  await old.query(readFileSync("prisma/migrations/0_inicial/migration.sql", "utf8"));
  await old.query("ALTER TABLE tasks ADD COLUMN IF NOT EXISTS project TEXT");
  await old.end();
  prisma("migrate", "resolve", "--applied", "0_inicial");
}
prisma("migrate", "deploy");
console.log("\nTablas al día.");
