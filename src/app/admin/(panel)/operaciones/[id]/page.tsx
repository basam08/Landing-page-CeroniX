import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { formatEUR, PROJECT_LABEL, SERVICE_LABEL, whatsappLink } from "@/lib/business";
import { field, Options, PageTitle, panel, primary, secondary, Section, Stat } from "../../../_components/ui";
import { setProjectStatus, startOnboarding, updateClient } from "../actions";
import Board from "../Board";

export default async function ClientePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();

  const client = await db().client.findUnique({
    where: { id },
    include: {
      entries: { where: { type: "ingreso", status: "cobrado" } },
      maintenances: { where: { active: true } },
      projects: {
        orderBy: { createdAt: "desc" },
        include: { milestones: { orderBy: { position: "asc" }, include: { tasks: { orderBy: { id: "asc" } } } } },
      },
    },
  });
  if (!client) notFound();

  const sum = (values: unknown[]) => values.reduce<number>((total, v) => total + Number(v), 0);
  const whatsapp = whatsappLink(client.phone);

  return (
    <div>
      <Link href="/admin/operaciones" className="text-sm text-white/45 hover:text-white">
        ← Operaciones
      </Link>
      <div className="mt-3">
        <PageTitle title={client.name}>
          <div className="flex flex-wrap gap-2">
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={secondary}>
                Abrir WhatsApp
              </a>
            )}
            {client.leadId && (
              <Link href={`/admin/crm/${client.leadId}`} className={secondary}>
                Ver en el CRM
              </Link>
            )}
          </div>
        </PageTitle>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3">
        <Stat label="Cobrado de este cliente" value={formatEUR(sum(client.entries.map((e) => e.amount)))} />
        <Stat label="Mantenimiento al mes" value={formatEUR(sum(client.maintenances.map((m) => m.monthlyAmount)))} />
      </div>

      <Section title="Ficha">
        <form
          key={JSON.stringify([client.name, client.email, client.phone, client.notes, client.serviceStatus])}
          action={updateClient.bind(null, client.id)}
          className={`${panel} grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-4`}
        >
          <input name="name" required defaultValue={client.name} aria-label="Nombre" className={field} />
          <input name="email" type="email" defaultValue={client.email ?? ""} placeholder="Email" aria-label="Email" className={field} />
          <input name="phone" defaultValue={client.phone ?? ""} placeholder="Teléfono" aria-label="Teléfono" className={field} />
          <select name="service" defaultValue={client.serviceStatus} aria-label="Estado del servicio" className={field}>
            <Options entries={Object.entries(SERVICE_LABEL)} />
          </select>
          <textarea
            name="notes"
            rows={3}
            defaultValue={client.notes ?? ""}
            placeholder="Notas"
            aria-label="Notas"
            className={`${field} sm:col-span-2 lg:col-span-4`}
          />
          <button type="submit" className={`${primary} lg:justify-self-start`}>
            Guardar cambios
          </button>
        </form>
      </Section>

      {client.projects.length === 0 ? (
        <form action={startOnboarding.bind(null, client.id)}>
          <button type="submit" className={primary}>
            Crear tablero de arranque desde hoy
          </button>
        </form>
      ) : (
        client.projects.map((p) => (
          <Section key={p.id} title={p.name}>
            <form action={setProjectStatus.bind(null, p.id)} className="mb-3 flex flex-wrap gap-2">
              <select key={p.status} name="status" defaultValue={p.status} aria-label="Fase del proyecto" className={`${field} !w-auto`}>
                <Options entries={Object.entries(PROJECT_LABEL)} />
              </select>
              <button type="submit" className={secondary}>
                Cambiar fase
              </button>
            </form>
            <Board milestones={p.milestones} />
          </Section>
        ))
      )}
    </div>
  );
}
