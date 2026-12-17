import { db } from "@/lib/prisma";

const WINDOW_MINUTES = 15;
const MAX_ATTEMPTS = 5;

/**
 * Apunta el intento ANTES de comprobar la contraseña y devuelve false si ya van
 * demasiados. Así no se puede saltar lanzando muchos intentos a la vez.
 */
export async function allowAttempt(ip: string): Promise<boolean> {
  const now = Date.now();
  await db().loginAttempt.create({ data: { ip } });
  const count = await db().loginAttempt.count({
    where: { ip, createdAt: { gt: new Date(now - WINDOW_MINUTES * 60_000) } },
  });
  // limpieza de intentos antiguos
  await db().loginAttempt.deleteMany({ where: { createdAt: { lt: new Date(now - 86_400_000) } } });
  return count <= MAX_ATTEMPTS;
}

export async function clearAttempts(ip: string): Promise<void> {
  await db().loginAttempt.deleteMany({ where: { ip } });
}

/** IP del visitante. En Vercel estas cabeceras las pone la propia plataforma. */
export const clientIp = (headers: Headers) =>
  headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "local";
