// Recibe el formulario de diagnóstico de la web y lo guarda en el CRM.
import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { clientIp } from "@/lib/rate-limit";
import { text } from "@/lib/business";
import type { Sector } from "@/generated/prisma/enums";

const MAX_PER_HOUR = 5;

const SECTOR: Record<string, Sector> = {
  b2b: "B2B",
  local: "LOCAL",
  realestate: "REAL_ESTATE",
  creadores: "INFOPRODUCTOS",
  otro: "OTRO",
};

const fail = (status: number) => NextResponse.json({ ok: false }, { status });

export async function POST(request: Request) {
  // Solo desde la propia web
  const origin = request.headers.get("origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get("host"))) return fail(403);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400);
  }

  // Campo trampa: una persona no lo ve, un robot lo rellena
  if (form.get("_gotcha")) return NextResponse.json({ ok: true });

  const email = text(form, "email", 200)?.toLowerCase();
  const sectorValue = text(form, "sector", 30) ?? "otro";
  const message = text(form, "message", 2000) ?? "";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400);

  try {
    const ipHash = createHash("sha256")
      .update(`${process.env.AUTH_SECRET ?? ""}:${clientIp(request.headers)}`)
      .digest("hex");
    const recent = await db().formSubmission.count({
      where: { ipHash, createdAt: { gt: new Date(Date.now() - 3_600_000) } },
    });
    if (recent >= MAX_PER_HOUR) return fail(429);

    const submission = { email, sector: sectorValue, message, ipHash };
    // Si esa persona ya está en el embudo, se añade a su ficha en vez de duplicarla
    const open = await db().lead.findFirst({
      where: { email, stage: { notIn: ["GANADO", "PERDIDO"] } },
      orderBy: { createdAt: "desc" },
    });
    if (open) {
      await db().lead.update({
        where: { id: open.id },
        data: { submissions: { create: submission } },
      });
    } else {
      await db().lead.create({
        data: {
          email,
          sector: SECTOR[sectorValue] ?? "OTRO",
          source: "WEB",
          line: "servicios",
          submissions: { create: submission },
        },
      });
    }
  } catch (error) {
    console.error("Formulario: no se pudo guardar", (error as Error).message);
    return fail(500);
  }

  return NextResponse.json({ ok: true });
}
