import Link from "next/link";
import { db } from "@/lib/prisma";
import { currentLine, requireAdmin } from "@/lib/session";
import { addDays, dayToDate, formatDay, formatEUR, isDay, madridDay, weekStart } from "@/lib/business";
import { googleTasksConfigured } from "@/lib/google-tasks";
import { NewTaskForm, TaskRow } from "../_components/tasks";
import { Empty, PageTitle, secondary, Section, Stat } from "../_components/ui";
import SyncButton from "./SyncButton";

export default async function DireccionPage({ searchParams }: { searchParams: Promise<{ dia?: string }> }) {
  await requireAdmin();
  const line = await currentLine();
  const today = madridDay();
  const { dia } = await searchParams;
  const day = isDay(dia) ? dia : today;
  const byLine = line ? { line } : {};
  const monday = weekStart(today);

  const [income, qualified, projects, dayTasks, overdue, undated] = await Promise.all([
    db().financeEntry.aggregate({
      _sum: { amount: true },
      where: {
        ...byLine,
        type: "ingreso",
        status: "cobrado",
        date: { gte: dayToDate(`${today.slice(0, 7)}-01`), lte: dayToDate(today) },
      },
    }),
    // Se pide un día de más y se ajusta a la hora de Madrid
    db().lead.findMany({
      where: { ...byLine, qualifiedAt: { gte: dayToDate(addDays(monday, -1)) } },
      select: { qualifiedAt: true },
    }),
    db().project.count({ where: { ...byLine, status: { in: ["ARRANQUE", "MANTENIMIENTO"] } } }),
    db().task.findMany({
      where: { ...byLine, kind: "tarea", dueDate: dayToDate(day) },
      orderBy: [{ done: "asc" }, { createdAt: "asc" }],
    }),
    day === today
      ? db().task.findMany({
          where: { ...byLine, kind: "tarea", done: false, dueDate: { lt: dayToDate(today) } },
          orderBy: { dueDate: "asc" },
        })
      : Promise.resolve([]),
    db().task.count({ where: { ...byLine, kind: "tarea", done: false, dueDate: null } }),
  ]);

  const qualifiedThisWeek = qualified.filter((l) => l.qualifiedAt && madridDay(l.qualifiedAt) >= monday).length;

  return (
    <div>
      <PageTitle title="Dirección General" hint="Lo importante en una pantalla." />

      <div className="mb-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Ingresos cobrados este mes" value={formatEUR(Number(income._sum.amount ?? 0))} />
        <Stat label="Leads cualificados esta semana" value={qualifiedThisWeek} />
        <Stat label="Proyectos activos" value={projects} />
        {/* TODO: contar piezas publicadas cuando exista Marketing y Contenidos (Fase 2B) */}
        <Stat label="Piezas publicadas" value="—" note="Se contará con Marketing (Fase 2B)" />
      </div>

      <Section title={day === today ? "Mi Agenda · hoy" : `Mi Agenda · ${formatDay(dayToDate(day))}`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <Link href={`/admin?dia=${addDays(day, -1)}`} className={secondary}>
              ← Anterior
            </Link>
            {day !== today && (
              <Link href="/admin" className={secondary}>
                Hoy
              </Link>
            )}
            <Link href={`/admin?dia=${addDays(day, 1)}`} className={secondary}>
              Siguiente →
            </Link>
          </div>
          <SyncButton configured={googleTasksConfigured()} />
        </div>

        <NewTaskForm key={`${day}-${line}`} line={line} day={day} />

        {overdue.length > 0 && (
          <>
            <p className="mb-2 text-sm font-semibold text-red-400">Atrasadas ({overdue.length})</p>
            <ul className="mb-6 space-y-2">
              {overdue.map((t) => (
                <TaskRow key={t.id} task={t} />
              ))}
            </ul>
          </>
        )}

        {dayTasks.length === 0 ? (
          <Empty>No hay tareas para este día.</Empty>
        ) : (
          <ul className="space-y-2">
            {dayTasks.map((t) => (
              <TaskRow key={t.id} task={t} />
            ))}
          </ul>
        )}

        {undated > 0 && (
          <p className="mt-4 text-sm text-white/45">
            Tienes {undated} tareas sin fecha.{" "}
            <Link href="/admin/tareas" className="underline">
              Verlas
            </Link>
          </p>
        )}
      </Section>
    </div>
  );
}
