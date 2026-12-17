// Sincronización con Google Tasks (no confundir con Google Cloud Tasks).
// Documentación: https://developers.google.com/workspace/tasks/reference/rest
// Permiso necesario: https://www.googleapis.com/auth/tasks
import { google, type tasks_v1 } from "googleapis";
import { db } from "@/lib/prisma";
import { dateToDay, LINES, type LineId, isLine } from "@/lib/business";

export function googleTasksConfigured() {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REFRESH_TOKEN
  );
}

function api(): tasks_v1.Tasks {
  const auth = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);
  auth.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
  return google.tasks({ version: "v1", auth });
}

/** Una lista de Google Tasks por línea de negocio. La crea la primera vez. */
async function ensureListId(line: LineId): Promise<string> {
  const row = await db().businessLine.findUniqueOrThrow({ where: { id: line } });
  if (row.googleListId) return row.googleListId;

  const tasks = api();
  const existing = await tasks.tasklists.list({ maxResults: 100 });
  let id = existing.data.items?.find((l) => l.title === row.name)?.id;
  if (!id) id = (await tasks.tasklists.insert({ requestBody: { title: row.name } })).data.id;
  if (!id) throw new Error("Google no devolvió el identificador de la lista");

  await db().businessLine.update({ where: { id: line }, data: { googleListId: id } });
  return id;
}

/** Crea la tarea en Google o actualiza la que ya está enlazada */
export async function pushTaskToGoogle(taskId: number): Promise<void> {
  if (!googleTasksConfigured()) return;
  const task = await db().task.findUnique({ where: { id: taskId } });
  if (!task || task.kind !== "tarea") return;

  const body: tasks_v1.Schema$Task = {
    title: task.title.slice(0, 1024),
    notes: task.notes?.slice(0, 8192) ?? undefined,
    // Google solo guarda el día, no la hora
    due: task.dueDate ? `${dateToDay(task.dueDate)}T00:00:00.000Z` : undefined,
    status: task.done ? "completed" : "needsAction",
  };

  if (task.googleTaskId && task.googleListId) {
    await api().tasks.patch({
      tasklist: task.googleListId,
      task: task.googleTaskId,
      requestBody: task.done ? body : { ...body, completed: null },
    });
    return;
  }

  const tasklist = await ensureListId(isLine(task.line) ? task.line : "servicios");
  const created = await api().tasks.insert({ tasklist, requestBody: body });
  await db().task.update({
    where: { id: task.id },
    data: { googleTaskId: created.data.id, googleListId: tasklist },
  });
}

/** Como pushTaskToGoogle, pero un fallo de Google no rompe el panel */
export async function pushTasksSafely(ids: number[]): Promise<void> {
  for (const id of ids) {
    try {
      await pushTaskToGoogle(id);
    } catch (error) {
      console.error("Google Tasks: no se pudo enviar la tarea", id, (error as Error).message);
    }
  }
}

export async function deleteGoogleTaskSafely(tasklist: string | null, task: string | null): Promise<void> {
  if (!googleTasksConfigured() || !tasklist || !task) return;
  try {
    await api().tasks.delete({ tasklist, task });
  } catch (error) {
    console.error("Google Tasks: no se pudo borrar la tarea", (error as Error).message);
  }
}

/**
 * 1) Marca como hechas (DONE) las tareas que se hayan completado en Google.
 * 2) Envía a Google las tareas pendientes que todavía no estaban allí.
 */
export async function syncGoogleTasksStatus(): Promise<{ completed: number; sent: number }> {
  if (!googleTasksConfigured()) throw new Error("Google Tasks no está configurado");
  let completed = 0;

  for (const line of LINES) {
    const tasklist = await ensureListId(line.id);
    const ids: string[] = [];
    let pageToken: string | undefined;
    do {
      const { data } = await api().tasks.list({
        tasklist,
        maxResults: 100,
        pageToken,
        showCompleted: true,
        // Sin esto no salen las completadas desde las apps de Google
        showHidden: true,
      });
      for (const item of data.items ?? []) {
        if (item.status === "completed" && item.id) ids.push(item.id);
      }
      pageToken = data.nextPageToken ?? undefined;
    } while (pageToken);

    if (ids.length) {
      const result = await db().task.updateMany({
        where: { googleTaskId: { in: ids }, done: false },
        data: { done: true, completedAt: new Date() },
      });
      completed += result.count;
    }
  }

  const pending = await db().task.findMany({
    where: { kind: "tarea", done: false, googleTaskId: null },
    select: { id: true },
    take: 100,
  });
  await pushTasksSafely(pending.map((t) => t.id));
  const sent = await db().task.count({ where: { id: { in: pending.map((t) => t.id) }, googleTaskId: { not: null } } });

  return { completed, sent };
}
