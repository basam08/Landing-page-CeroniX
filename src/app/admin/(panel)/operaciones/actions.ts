"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { createOnboarding } from "@/lib/crm";
import { pushTasksSafely } from "@/lib/google-tasks";
import { isLine, PROJECT_LABEL, SERVICE_LABEL, text } from "@/lib/business";
import type { ProjectStatus, ServiceStatus } from "@/generated/prisma/enums";

const refresh = () => revalidatePath("/admin", "layout");

export async function createClient(formData: FormData) {
  await requireAdmin();
  const name = text(formData, "name", 120);
  if (!name) return;
  const line = formData.get("line");
  const board = formData.get("board") === "on";

  const taskIds = await db().$transaction(async (tx) => {
    const client = await tx.client.create({
      data: {
        name,
        line: isLine(line) ? line : "servicios",
        email: text(formData, "email", 200),
        phone: text(formData, "phone", 40),
      },
    });
    return board ? createOnboarding(tx, client) : [];
  });
  if (taskIds.length) after(() => pushTasksSafely(taskIds));
  refresh();
}

/** Crea el tablero de 2 semanas a un cliente que todavía no tiene proyecto */
export async function startOnboarding(clientId: number) {
  await requireAdmin();
  const taskIds = await db().$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM clients WHERE id = ${clientId} FOR UPDATE`;
    const client = await tx.client.findUnique({ where: { id: clientId }, include: { projects: true } });
    if (!client || client.projects.length > 0) return [];
    return createOnboarding(tx, client);
  });
  if (taskIds.length) after(() => pushTasksSafely(taskIds));
  refresh();
}

export async function updateClient(id: number, formData: FormData) {
  await requireAdmin();
  const name = text(formData, "name", 120);
  const service = String(formData.get("service")) as ServiceStatus;
  if (!name) return;
  await db().client.update({
    where: { id },
    data: {
      name,
      email: text(formData, "email", 200),
      phone: text(formData, "phone", 40),
      notes: text(formData, "notes", 4000),
      ...(service in SERVICE_LABEL ? { serviceStatus: service } : {}),
    },
  });
  refresh();
}

export async function setProjectStatus(id: number, formData: FormData) {
  await requireAdmin();
  const status = String(formData.get("status")) as ProjectStatus;
  if (!(status in PROJECT_LABEL)) return;
  await db().project.update({ where: { id }, data: { status } });
  refresh();
}
