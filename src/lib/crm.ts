// Reglas del CRM y del arranque de clientes.
import { db } from "@/lib/prisma";
import type { LeadStage } from "@/generated/prisma/enums";
import { addDays, dayToDate, madridDay, ONBOARDING, STAGE_LABEL } from "@/lib/business";

type Tx = Parameters<Parameters<ReturnType<typeof db>["$transaction"]>[0]>[0];

/** Crea el proyecto de arranque con sus hitos y tareas. Devuelve los ids de las tareas. */
export async function createOnboarding(
  tx: Tx,
  client: { id: number; name: string; line: string }
): Promise<number[]> {
  const start = madridDay();
  const project = await tx.project.create({
    data: { clientId: client.id, line: client.line, name: `Arranque: ${client.name}`, startDate: dayToDate(start) },
  });

  const taskIds: number[] = [];
  for (const step of ONBOARDING) {
    const dueDate = dayToDate(addDays(start, step.endDay - 1));
    const milestone = await tx.milestone.create({
      data: {
        projectId: project.id,
        position: step.position,
        title: step.title,
        startDay: step.startDay,
        endDay: step.endDay,
        dueDate,
      },
    });
    for (const title of step.tasks) {
      const task = await tx.task.create({
        data: {
          title: `${title} · ${client.name}`,
          kind: "tarea",
          priority: "media",
          dueDate,
          line: client.line,
          department: "OPERACIONES",
          milestoneId: milestone.id,
        },
      });
      taskIds.push(task.id);
    }
  }
  return taskIds;
}

/**
 * Cambia la fase de un prospecto. Al ganar la venta crea el cliente y su tablero
 * (una sola vez, aunque se mueva varias veces). Devuelve las tareas creadas.
 */
export async function setLeadStage(leadId: number, stage: LeadStage): Promise<number[]> {
  return db().$transaction(async (tx) => {
    // Bloquea la fila: dos clics seguidos no crean dos tableros
    await tx.$queryRaw`SELECT id FROM leads WHERE id = ${leadId} FOR UPDATE`;
    const lead = await tx.lead.findUnique({ where: { id: leadId }, include: { client: true } });
    if (!lead || lead.stage === stage) return [];

    const now = new Date();
    const qualifies = stage !== "ENTRANTE" && stage !== "PERDIDO";
    await tx.lead.update({
      where: { id: leadId },
      data: {
        stage,
        qualifiedAt: lead.qualifiedAt ?? (qualifies ? now : null),
        closedAt: stage === "GANADO" || stage === "PERDIDO" ? now : null,
        activities: {
          create: { kind: "ETAPA", text: `${STAGE_LABEL[lead.stage]} → ${STAGE_LABEL[stage]}` },
        },
      },
    });

    if (stage !== "GANADO" || lead.client) return [];

    const client = await tx.client.create({
      data: {
        name: lead.company || lead.name || lead.email || `Cliente ${lead.id}`,
        line: lead.line,
        email: lead.email,
        phone: lead.phone,
        leadId: lead.id,
      },
    });
    return createOnboarding(tx, client);
  });
}
