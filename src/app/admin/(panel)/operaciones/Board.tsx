import { TaskRow } from "../../_components/tasks";
import { panel } from "../../_components/ui";
import { formatDay } from "@/lib/business";
import type { Milestone, Task } from "@/generated/prisma/client";

export default function Board({ milestones }: { milestones: (Milestone & { tasks: Task[] })[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {milestones.map((m) => {
        const done = m.tasks.filter((t) => t.done).length;
        return (
          <div key={m.id} className={`${panel} p-3`}>
            <p className="text-xs text-white/40">
              Hito {m.position} · {m.startDay === m.endDay ? `día ${m.startDay}` : `días ${m.startDay}-${m.endDay}`}
            </p>
            <p className="text-sm font-semibold">{m.title}</p>
            <p className="mb-3 text-xs text-white/40">
              Antes del {formatDay(m.dueDate)} · {done}/{m.tasks.length}
            </p>
            <ul className="space-y-2">
              {m.tasks.map((t) => (
                <TaskRow key={t.id} task={{ ...t, priority: null, dueDate: null }} showLine={false} />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
