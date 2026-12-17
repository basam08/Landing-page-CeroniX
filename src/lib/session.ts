import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { isLine, type LineId } from "@/lib/business";

export const LINE_COOKIE = "linea";

/**
 * Comprobación obligatoria en cada página y en cada acción del servidor: una acción
 * se puede llamar desde fuera sin pasar por la página.
 */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  return session;
}

/** Línea elegida en el filtro de la cabecera; null = todo el ecosistema */
export async function currentLine(): Promise<LineId | null> {
  const value = (await cookies()).get(LINE_COOKIE)?.value;
  return isLine(value) ? value : null;
}
