import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { ACTIVITY_LABEL, whatsappLink } from "@/lib/business";
import ConfirmButton from "../../../_components/ConfirmButton";
import { NewTaskForm, TaskRow } from "../../../_components/tasks";
import { Empty, field, Options, PageTitle, panel, primary, secondary, Section } from "../../../_components/ui";
import { addActivity, deleteLead, updateLead } from "../actions";
import LeadFields from "../LeadFields";
import StageSelect from "../StageSelect";

const when = (d: Date) => d.toLocaleString("es-ES", { timeZone: "Europe/Madrid", dateStyle: "medium", timeStyle: "short" });

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const lead = await db().lead.findUnique({
    where: { id },
    include: {
      activities: { orderBy: { createdAt: "desc" } },
      submissions: { orderBy: { createdAt: "desc" } },
      tasks: { orderBy: [{ done: "asc" }, { createdAt: "desc" }] },
      client: true,
    },
  });
  if (!lead) notFound();

  const whatsapp = whatsappLink(lead.phone);

  return (
    <div>
      <Link href="/admin/crm" className="text-sm text-white/45 hover:text-white">
        ← CRM
      </Link>
      <div className="mt-3">
        <PageTitle title={lead.company || lead.name || lead.email || lead.phone || `Prospecto ${lead.id}`}>
          <div className="flex flex-wrap items-center gap-2">
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={secondary}>
                Abrir WhatsApp
              </a>
            )}
            {lead.client && (
              <Link href={`/admin/operaciones/${lead.client.id}`} className={secondary}>
                Ver cliente
              </Link>
            )}
            <StageSelect id={lead.id} stage={lead.stage} />
          </div>
        </PageTitle>
      </div>

      <Section title="Ficha">
        <form
          key={lead.updatedAt.getTime()}
          action={updateLead.bind(null, lead.id)}
          className={`${panel} grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-4`}
        >
          <LeadFields lead={lead} />
          <textarea
            name="notes"
            rows={3}
            defaultValue={lead.notes ?? ""}
            placeholder="Notas"
            aria-label="Notas"
            className={`${field} sm:col-span-2 lg:col-span-4`}
          />
          <button type="submit" className={`${primary} lg:justify-self-start`}>
            Guardar cambios
          </button>
        </form>
      </Section>

      <Section title="Historial de contactos y demos">
        <form action={addActivity.bind(null, lead.id)} className="mb-4 flex flex-wrap gap-2">
          <select name="kind" defaultValue="NOTA" aria-label="Tipo" className={`${field} !w-auto`}>
            <Options entries={Object.entries(ACTIVITY_LABEL).filter(([k]) => k !== "ETAPA")} />
          </select>
          <input name="text" placeholder="Qué pasó" aria-label="Qué pasó" className={`${field} min-w-[180px] flex-1`} />
          <input name="url" type="url" placeholder="Enlace a la demo (opcional)" aria-label="Enlace" className={`${field} min-w-[180px] flex-1`} />
          <button type="submit" className={primary}>
            Apuntar
          </button>
        </form>
        {lead.activities.length === 0 ? (
          <Empty>Sin contactos apuntados.</Empty>
        ) : (
          <ul className="space-y-2">
            {lead.activities.map((a) => (
              <li key={a.id} className={`${panel} px-3 py-2.5`}>
                <p className="text-xs text-white/40">
                  {ACTIVITY_LABEL[a.kind]} · {when(a.createdAt)}
                </p>
                <p className="break-words text-sm text-white/85">{a.text}</p>
                {a.url && (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="break-all text-xs underline">
                    {a.url}
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Tareas de seguimiento">
        <NewTaskForm line={lead.line} department="COMERCIAL" leadId={lead.id} />
        <ul className="space-y-2">
          {lead.tasks.map((t) => (
            <TaskRow key={t.id} task={t} />
          ))}
        </ul>
      </Section>

      {lead.submissions.length > 0 && (
        <Section title="Formularios enviados desde la web">
          <ul className="space-y-2">
            {lead.submissions.map((s) => (
              <li key={s.id} className={`${panel} px-3 py-2.5`}>
                <p className="text-xs text-white/40">{when(s.createdAt)}</p>
                <p className="whitespace-pre-wrap break-words text-sm text-white/85">{s.message || "(sin mensaje)"}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <form action={deleteLead.bind(null, lead.id)}>
        <ConfirmButton
          message="¿Borrar este prospecto, su historial y sus formularios? No se puede deshacer."
          className="text-sm text-red-400 hover:underline"
        >
          Borrar prospecto
        </ConfirmButton>
      </form>
    </div>
  );
}
