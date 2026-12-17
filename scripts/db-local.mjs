// Panel en local con una base de datos DE PRUEBA, sin tocar la real.
//   npm run dev:local            -> arranca base, tablas, usuario de prueba y la web
//   npm run dev:local -- --solo-db  -> solo la base de datos y las tablas
import EmbeddedPostgres from "embedded-postgres";
import pg from "pg";
import bcrypt from "bcryptjs";
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const carpeta = fileURLToPath(new URL("../.local-db", import.meta.url));
const PUERTO_DB = 54341;
const PUERTO_WEB = process.env.PUERTO ?? "3200";
const URL_LOCAL = `postgresql://ceronix:local@127.0.0.1:${PUERTO_DB}/ceronix`;

const base = new EmbeddedPostgres({
  databaseDir: carpeta,
  user: "ceronix",
  password: "local",
  port: PUERTO_DB,
  persistent: true,
  // Igual que Neon: sin esto Windows la crea en WIN1252 y no admite algunos caracteres
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
  onLog: () => {},
});
if (!existsSync(carpeta + "/PG_VERSION")) await base.initialise();
await base.start();
try {
  await base.createDatabase("ceronix");
} catch {
  // ya existía
}

// Las variables del entorno mandan sobre .env.local: así nada apunta a lo real
const env = {
  ...process.env,
  DATABASE_URL: URL_LOCAL,
  DATABASE_URL_UNPOOLED: URL_LOCAL,
  AUTH_SECRET: randomBytes(32).toString("base64"),
  NEXT_PUBLIC_FORMSPREE_ID: "",
  GOOGLE_CLIENT_ID: "",
  GOOGLE_CLIENT_SECRET: "",
  GOOGLE_REFRESH_TOKEN: "",
};

const migrar = spawnSync(process.execPath, ["node_modules/prisma/build/index.js", "migrate", "deploy"], {
  cwd: raiz,
  env,
  stdio: "inherit",
});
if (migrar.status !== 0) {
  await base.stop();
  process.exit(1);
}

const cliente = new pg.Client({ connectionString: URL_LOCAL });
await cliente.connect();
const clave = process.env.CLAVE_PRUEBA || randomBytes(9).toString("base64url");
await cliente.query(
  `INSERT INTO admin_user (email, password_hash) VALUES ($1, $2)
   ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
  ["prueba@local.test", await bcrypt.hash(clave, 12)]
);
await cliente.query("DELETE FROM login_attempts");
await cliente.end();

let web;
if (!process.argv.includes("--solo-db")) {
  web = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-p", PUERTO_WEB], {
    cwd: raiz,
    env,
    stdio: "inherit",
  });
}

console.log(`\nBASE DE PRUEBA LISTA (puerto ${PUERTO_DB})`);
console.log(`Panel:       http://localhost:${PUERTO_WEB}/admin`);
console.log(`Usuario:     prueba@local.test`);
console.log(`Contraseña:  ${clave}   (solo vale para esta base de prueba)\n`);

const parar = async () => {
  web?.kill();
  await base.stop();
  process.exit(0);
};
process.on("SIGINT", parar);
process.on("SIGTERM", parar);
setInterval(() => {}, 1 << 30);
