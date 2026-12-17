"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { setLeadStage } from "@/lib/crm";
import { pushTasksSafely } from "@/lib/google-tasks";
import { httpUrl, isLine, parseAmount, SECTORS, STAGES, text } from "@/lib/business";
import type { ActivityKind, LeadSource, LeadStage, Sector } from "@/generated/prisma/enums";

const refresh = () => revalidatePath("/admin", "layout");

function leadData(formData: FormData) {
  const sector = String(formData.get("sector")) as Sector;
  const source = String(formData.get("source")) as LeadSource;
  const line = formData.get("line");
  const budget = parseAmount(formData.get("budget"));
  return {
    name: text(formData, "name", 120),
    company: text(formData, "company", 120),
    email: text(formData, "email", 200)?.toLowerCase() ?? null,
    phone: text(formData, "phone", 40),
    sector: SECTORS.includes(sector) ? sector : ("OTRO" as const),
    source: ["WEB", "WHATSAPP", "OTRO"].includes(source) ? source : ("OTRO" as const),
    line: isLine(line) ? line : "servicios",
    budget: budget !== null && budget >= 0 && budget < 1e9 ? budget : null,
    notes: text(formData, "notes", 4000),
  };
}

export async function createLead(formData: FormData) {
  await requireAdmin();
  const data = leadData(formData);
  if (!data.name && !data.company && !data.email && !data.phone) return;
  await db().lead.create({ data });
  refresh();
}

export async function updateLead(id: number, formData: FormData) {
  await requireAdmin();
  await db().lead.update({ where: { id }, data: leadData(formData) });
  refresh();
}

export async function moveLead(id: number, stage: string) {
  await requireAdmin();
  if (!STAGES.includes(stage as LeadStage)) return;
  const taskIds = await setLeadStage(id, stage as LeadStage);
  if (taskIds.length) after(() => pushTasksSafely(taskIds));
  refresh();
}

export async function addActivity(leadId: number, formData: FormData) {
  await requireAdmin();
  const kind = String(formData.get("kind")) as ActivityKind;
  const body = text(formData, "text", 2000);
  const url = httpUrl(text(formData, "url", 500));
  if (!body && !url) return;
  await db().leadActivity.create({
    data: {
      leadId,
      kind: ["NOTA", "LLAMADA", "WHATSAPP", "EMAIL", "DEMO"].includes(kind) ? kind : "NOTA",
      text: body ?? "Demo enviada",
      url,
    },
  });
  refresh();
}

/** Borra el prospecto con su historial y sus formularios (también sirve para una petición de borrado) */
export async function deleteLead(id: number) {
  await requireAdmin();
  await db().lead.delete({ where: { id } });
  refresh();
  redirect("/admin/crm");
}
