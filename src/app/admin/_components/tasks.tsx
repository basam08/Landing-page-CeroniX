import { addTask, deleteTask, toggleTask } from "../_actions";
import ConfirmButton from "./ConfirmButton";
import { field, Options, primary, Tag } from "./ui";
import { formatDay, lineLabel, LINES } from "@/lib/business";
import type { Task } from "@/generated/prisma/client";

const PRIORITY: Record<string, string> = { alta: "Alta", media: "Media", baja: "Baja" };

export function TaskRow({ task, showLine = true }: { task: Task; showLine?: boolean }) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
      <form action={toggleTask.bind(null, task.id)} className="flex">
        <button
          type="submit"
          aria-label={task.done ? `Marcar como pendiente: ${task.title}` : `Marcar como hecha: ${task.title}`}
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
            task.done ? "border-white bg-white" : "border-white/30 hover:border-white"
          }`}
        >
          {task.done && (
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 6L9 17l-5-5" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </form>

      <div className="min-w-0 flex-1">
        <p className={`break-words text-sm ${task.done ? "text-white/35 line-through" : "text-white/90"}`}>
          {task.title}
        </p>
        <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-white/40">
          {task.priority && <span>{PRIORITY[task.priority]}</span>}
          {task.dueDate && <span>{formatDay(task.dueDate)}</span>}
          {showLine && task.line && <Tag>{lineLabel(task.line)}</Tag>}
        </p>
      </div>

      <form action={deleteTask.bind(null, task.id)} className="flex">
        <ConfirmButton
          message={`¿Borrar la tarea "${task.title}"?`}
          label={`Borrar: ${task.title}`}
          className="shrink-0 px-1 text-white/30 transition-colors hover:text-white/70"
        >
          ✕
        </ConfirmButton>
      </form>
    </li>
  );
}

export function NewTaskForm({
  line,
  day,
  department = "DIRECCION",
  leadId,
  milestoneId,
}: {
  line: string | null;
  day?: string;
  department?: string;
  leadId?: number;
  milestoneId?: number;
}) {
  return (
    <form action={addTask} className="mb-4 flex flex-wrap gap-2">
      <input type="hidden" name="department" value={department} />
      {leadId && <input type="hidden" name="lead_id" value={leadId} />}
      {milestoneId && <input type="hidden" name="milestone_id" value={milestoneId} />}
      <input name="title" required placeholder="Nueva tarea..." aria-label="Tarea" className={`${field} min-w-[180px] flex-1`} />
      <input type="date" name="due_date" defaultValue={day} aria-label="Fecha" className={`${field} !w-auto`} />
      <select name="priority" defaultValue="media" aria-label="Prioridad" className={`${field} !w-auto`}>
        <Options entries={Object.entries(PRIORITY)} />
      </select>
      <select name="line" defaultValue={line ?? "servicios"} aria-label="Línea" className={`${field} !w-auto`}>
        <Options entries={LINES.map((l) => [l.id, l.label])} />
      </select>
      <button type="submit" className={primary}>
        Añadir
      </button>
    </form>
  );
}
