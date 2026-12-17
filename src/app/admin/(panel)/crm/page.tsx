import { db } from "@/lib/prisma";
import { currentLine, requireAdmin } from "@/lib/session";
import { formatEUR, SECTOR_LABEL, whatsappLink } from "@/lib/business";
import { PageTitle, panel, primary } from "../../_components/ui";
import { createLead } from "./actions";
import Kanban from "./Kanban";
import LeadFields from "./LeadFields";

export default async function CrmPage() {
  await requireAdmin();
  const line = await currentLine();
  const leads = await db().lead.findMany({
    where: line ? { line } : {},
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <PageTitle title="CRM" hint="Arrastra cada tarjeta a su fase. Al ganar una venta se crea el tablero de arranque." />

      <details className={`${panel} mb-6 p-4`}>
        <summary className="cursor-pointer text-sm font-semibold">Añadir prospecto</summary>
        <form key={line ?? "todo"} action={createLead} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <LeadFields line={line} />
          <button type="submit" className={`${primary} sm:col-span-2 lg:col-span-4 lg:justify-self-start`}>
            Guardar
          </button>
        </form>
      </details>

      <Kanban
        cards={leads.map((l) => ({
          id: l.id,
          title: l.company || l.name || l.email || l.phone || `Prospecto ${l.id}`,
          stage: l.stage,
          sector: SECTOR_LABEL[l.sector],
          budget: l.budget ? formatEUR(Number(l.budget)) : null,
          whatsapp: whatsappLink(l.phone),
        }))}
      />
    </div>
  );
}
