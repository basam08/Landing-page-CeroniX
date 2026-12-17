import Link from "next/link";
import { db } from "@/lib/prisma";
import { currentLine, requireAdmin } from "@/lib/session";
import { lineLabel, LINES, PROJECT_LABEL, SERVICE_LABEL } from "@/lib/business";
import { Empty, field, Options, PageTitle, panel, primary, Section, Tag } from "../../_components/ui";
import { createClient } from "./actions";
import Board from "./Board";

export default async function OperacionesPage() {
  await requireAdmin();
  const line = await currentLine();
  const clients = await db().client.findMany({
    where: line ? { line } : {},
    orderBy: { createdAt: "desc" },
    include: {
      projects: {
        orderBy: { createdAt: "desc" },
        include: { milestones: { orderBy: { position: "asc" }, include: { tasks: { orderBy: { id: "asc" } } } } },
      },
    },
  });
  const starting = clients.flatMap((c) => c.projects.filter((p) => p.status === "ARRANQUE").map((p) => ({ ...p, client: c })));

  return (
    <div>
      <PageTitle title="Operaciones" hint="Clientes y arranques en 2 semanas." />

      <details className={`${panel} mb-8 p-4`}>
        <summary className="cursor-pointer text-sm font-semibold">Añadir cliente</summary>
        <form key={line ?? "todo"} action={createClient} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <input name="name" required placeholder="Nombre" aria-label="Nombre" className={field} />
          <input name="email" type="email" placeholder="Email" aria-label="Email" className={field} />
          <input name="phone" placeholder="Teléfono" aria-label="Teléfono" className={field} />
          <select name="line" defaultValue={line ?? "servicios"} aria-label="Línea" className={field}>
            <Options entries={LINES.map((l) => [l.id, l.label])} />
          </select>
          <label className="flex items-center gap-2 text-sm text-white/65 sm:col-span-2">
            <input type="checkbox" name="board" /> Crear el tablero de arranque desde hoy
          </label>
          <button type="submit" className={`${primary} lg:justify-self-start`}>
            Guardar
          </button>
        </form>
      </details>

      <Section title="Clientes">
        {clients.length === 0 ? (
          <Empty>Todavía no hay clientes.</Empty>
        ) : (
          <ul className="space-y-2">
            {clients.map((c) => {
              const project = c.projects[0];
              const tasks = project?.milestones.flatMap((m) => m.tasks) ?? [];
              return (
                <li key={c.id} className={`${panel} flex flex-wrap items-center justify-between gap-2 px-4 py-3`}>
                  <Link href={`/admin/operaciones/${c.id}`} className="text-sm font-semibold hover:underline">
                    {c.name}
                  </Link>
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag>{lineLabel(c.line)}</Tag>
                    <Tag>{SERVICE_LABEL[c.serviceStatus]}</Tag>
                    <Tag>{project ? PROJECT_LABEL[project.status] : "Sin proyecto"}</Tag>
                    {tasks.length > 0 && (
                      <span className="text-xs tabular-nums text-white/45">
                        {tasks.filter((t) => t.done).length}/{tasks.length} tareas
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Section>

      <Section title="Arranques en marcha">
        {starting.length === 0 ? (
          <Empty>Ninguno. Se crean solos al pasar una venta a «Cerrado Ganado».</Empty>
        ) : (
          starting.map((p) => (
            <div key={p.id} className="mb-6">
              <h3 className="mb-2 text-sm font-semibold text-white/70">{p.client.name}</h3>
              <Board milestones={p.milestones} />
            </div>
          ))
        )}
      </Section>
    </div>
  );
}
