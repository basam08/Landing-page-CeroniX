// Crea (o cambia la contraseña de) el usuario del panel.
//   npm run db:admin
// Usa DATABASE_URL de .env.local. Las tablas tienen que existir ya.
import pg from "pg";
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline";

try {
  process.loadEnvFile(".env.local");
} catch {
  // sin .env.local
}
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Falta DATABASE_URL en .env.local.");
  process.exit(1);
}

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
let hidden = false;
const write = rl._writeToOutput.bind(rl);
rl._writeToOutput = (s) => write(hidden ? (s.includes("\n") ? "\n" : "") : s);
const ask = (q) => new Promise((r) => rl.question(q, r));

console.log(`Base de datos: ${new URL(url).host}`);
const email = (await ask("Email de administrador: ")).trim();
process.stdout.write("Contraseña (mínimo 10 caracteres, no se ve al escribir): ");
hidden = true;
const password = await ask("");
hidden = false;
rl.close();

if (!email || password.length < 10) {
  console.error("\nEmail vacío o contraseña demasiado corta. No se ha guardado nada.");
  process.exit(1);
}

const client = new pg.Client({ connectionString: url });
await client.connect();
await client.query(
  `INSERT INTO admin_user (email, password_hash) VALUES ($1, $2)
   ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
  [email, await bcrypt.hash(password, 12)]
);
await client.end();
console.log("\nUsuario guardado. Entra en /admin/login.");
