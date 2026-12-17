"use server";

// Acciones comunes: filtro, sesión y tareas. Todas comprueban la sesión.
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { signOut } from "@/auth";
import { db } from "@/lib/prisma";
import { LINE_COOKIE, requireAdmin } from "@/lib/session";
import { dayToDate, isDay, isLine, text } from "@/lib/business";
import { deleteGoogleTaskSafely, pushTasksSafely } from "@/lib/google-tasks";

const refresh = () => revalidatePath("/admin", "layout");

export async function setLine(line: string) {
  await requireAdmin();
  const store = await cookies();
  if (isLine(line)) {
    store.set(LINE_COOKIE, line, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 });
  } else {
    store.delete(LINE_COOKIE);
  }
  refresh();
}

export async function logout() {
  await requireAdmin();
  await signOut({ redirectTo: "/admin/login" });
}

export async function addTask(formData: FormData) {
  await requireAdmin();
  const title = text(formData, "title", 300);
  if (!title) return;

  const kind = formData.get("kind") === "no_hacer" ? "no_hacer" : "tarea";
  const priority = text(formData, "priority");
  const due = formData.get("due_date");
  const line = formData.get("line");
  const department = text(formData, "department");
  const leadId = Number(formData.get("lead_id")) || null;
  const milestoneId = Number(formData.get("milestone_id")) || null;

  const task = await db().task.create({
    data: {
      title,
      kind,
      priority: kind === "tarea" && ["alta", "media", "baja"].includes(priority ?? "") ? priority : null,
      dueDate: kind === "tarea" && isDay(due) ? dayToDate(due) : null,
      line: isLine(line) ? line : null,
      department:
        department === "COMERCIAL" || department === "OPERACIONES" || department === "FINANZAS"
          ? department
          : "DIRECCION",
      leadId,
      milestoneId,
    },
  });
  after(() => pushTasksSafely([task.id]));
  refresh();
}

export async function toggleTask(id: number) {
  await requireAdmin();
  const task = await db().task.findUnique({ where: { id } });
  if (!task) return;
  await db().task.update({
    where: { id },
    data: { done: !task.done, completedAt: task.done ? null : new Date() },
  });
  after(() => pushTasksSafely([id]));
  refresh();
}

export async function deleteTask(id: number) {
  await requireAdmin();
  const task = await db().task.findUnique({ where: { id } });
  if (!task) return;
  await db().task.delete({ where: { id } });
  after(() => deleteGoogleTaskSafely(task.googleListId, task.googleTaskId));
  refresh();
}
