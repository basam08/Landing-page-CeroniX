// Consigue el permiso de Google Tasks y guarda GOOGLE_REFRESH_TOKEN en .env.local.
//   1. Pon GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET en .env.local (cliente "App de escritorio")
//   2. npm run google:token
// El token no se muestra en pantalla.
import { google } from "googleapis";
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";

try {
  process.loadEnvFile(".env.local");
} catch {
  // sin .env.local
}
const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;
if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
  console.error("Falta GOOGLE_CLIENT_ID o GOOGLE_CLIENT_SECRET en .env.local.");
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const server = createServer();
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const redirectUri = `http://127.0.0.1:${server.address().port}`;

const oauth = new google.auth.OAuth2(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, redirectUri);
const { codeVerifier, codeChallenge } = await oauth.generateCodeVerifierAsync();
const url = oauth.generateAuthUrl({
  access_type: "offline",
  prompt: "consent",
  scope: ["https://www.googleapis.com/auth/tasks"],
  state,
  code_challenge: codeChallenge,
  code_challenge_method: "S256",
});

console.log("\nAbre este enlace en el navegador y acepta el permiso:\n");
console.log(url + "\n");
if (process.platform === "win32") spawn("rundll32", ["url.dll,FileProtocolHandler", url], { detached: true }).unref();

const code = await new Promise((resolve, reject) => {
  server.on("request", (req, res) => {
    const params = new URL(req.url, redirectUri).searchParams;
    if (params.get("state") !== state) {
      res.writeHead(400).end("Petición no válida");
      return;
    }
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }).end("Listo. Ya puedes cerrar esta pestaña.");
    const value = params.get("code");
    if (value) resolve(value);
    else reject(new Error(params.get("error") ?? "sin código"));
  });
});
server.close();

const { tokens } = await oauth.getToken({ code, codeVerifier });
if (!tokens.refresh_token) {
  console.error("Google no devolvió un token permanente. Quita el acceso de la app en tu cuenta y repite.");
  process.exit(1);
}

let env = "";
try {
  env = readFileSync(".env.local", "utf8");
} catch {
  // se crea
}
const line = `GOOGLE_REFRESH_TOKEN=${tokens.refresh_token}`;
env = /^GOOGLE_REFRESH_TOKEN=.*$/m.test(env)
  ? env.replace(/^GOOGLE_REFRESH_TOKEN=.*$/m, () => line)
  : `${env.replace(/\n?$/, "\n")}${line}\n`;
writeFileSync(".env.local", env);
console.log("Guardado GOOGLE_REFRESH_TOKEN en .env.local. Copia las tres variables GOOGLE_ a Vercel.");
process.exit(0);
