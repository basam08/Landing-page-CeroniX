import { defineConfig } from "prisma/config";

// Prisma no lee .env.local por sí solo. Lo que ya venga en el entorno tiene prioridad.
try {
  process.loadEnvFile(".env.local");
} catch {
  // sin .env.local (por ejemplo en Vercel)
}

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // "prisma generate" (al compilar) no necesita base de datos
  ...(url ? { datasource: { url } } : {}),
});
