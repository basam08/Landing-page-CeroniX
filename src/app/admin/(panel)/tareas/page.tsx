import { db } from "@/lib/prisma";
import { currentLine, requireAdmin } from "@/lib/session";
import { LINES } from "@/lib/business";
import { addTask } from "../../_actions";
import { NewTaskForm, TaskRow } from "../../_components/tasks";
import { Empty, field, PageTitle, secondary, Section } from "../../_components/ui";

export default async function TareasPage() {
  await requireAdmin();
  const line = await currentLine();

  const tasks = await db().task.findMany({
    where: line ? { OR: [{ line }, { kind: "no_hacer" }] } : {},
    orderBy: [{ done: "asc" }, { dueDate: { sort: "asc", nulls: "last" } }, { createdAt: "asc" }],
  });
  const pending = tasks.filter((t) => t.kind === "tarea" && !t.done);
  const done = tasks.filter((t) => t.kind === "tarea" && t.done).slice(-20);
  const avoid = tasks.filter((t) => t.kind === "no_hacer");

  const columns = [
    ...LINES.filter((l) => !line || l.id === line),
    ...(line ? [] : [{ id: null, label: "Sin línea" }]),
  ]
    .map((c) => ({ ...c, items: pending.filter((t) => t.line === c.id) }))
    .filter((c) => c.id !== null || c.items.length > 0);

  return (
    <div>
      <PageTitle title="Tareas" hint="Todo lo pendiente, por línea de negocio." />
      <NewTaskForm key={line ?? "todo"} line={line} />

      <div className={`mb-10 grid gap-6 ${columns.length > 1 ? "md:grid-cols-3" : ""}`}>
        {columns.map((c) => (
          <div key={c.label}>
            <h2 className="mb-3 text-sm font-bold text-white">
              {c.label} <span className="text-white/35">{c.items.length}</span>
            </h2>
            {c.items.length === 0 ? (
              <Empty>Vacío por ahora.</Empty>
            ) : (
              <ul className="space-y-2">
                {c.items.map((t) => (
                  <TaskRow key={t.id} task={t} showLine={false} />
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <Section title="Lista de no hacer">
        <form action={addTask} className="mb-4 flex gap-2">
          <input type="hidden" name="kind" value="no_hacer" />
          <input name="title" required placeholder="Algo que NO voy a hacer..." aria-label="No hacer" className={field} />
          <button type="submit" className={secondary}>
            Añadir
          </button>
        </form>
        {avoid.length === 0 ? (
          <Empty>Vacía por ahora.</Empty>
        ) : (
          <ul className="space-y-2">
            {avoid.map((t) => (
              <TaskRow key={t.id} task={t} />
            ))}
          </ul>
        )}
      </Section>

      {done.length > 0 && (
        <Section title="Últimas hechas">
          <ul className="space-y-2">
            {done.map((t) => (
              <TaskRow key={t.id} task={t} />
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}
