import Link from "next/link";
import { db } from "@/lib/prisma";
import { currentLine, requireAdmin } from "@/lib/session";
import { SECTOR_LABEL } from "@/lib/business";
import { Empty, PageTitle, panel } from "../../../_components/ui";

export default async function FormulariosPage() {
  await requireAdmin();
  const line = await currentLine();
  const submissions = await db().formSubmission.findMany({
    where: line ? { lead: { line } } : {},
    include: { lead: { select: { sector: true } } },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div>
      <PageTitle title="Formularios de diagnóstico" hint="Lo que llega desde ceronix.es, lo más nuevo primero." />
      {submissions.length === 0 ? (
        <Empty>Todavía no ha llegado ninguno.</Empty>
      ) : (
        <ul className="space-y-2">
          {submissions.map((s) => (
            <li key={s.id} className={`${panel} px-4 py-3`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Link href={`/admin/crm/${s.leadId}`} className="break-all text-sm font-semibold hover:underline">
                  {s.email}
                </Link>
                <span className="text-xs text-white/40">
                  {s.createdAt.toLocaleString("es-ES", { timeZone: "Europe/Madrid", dateStyle: "medium", timeStyle: "short" })}
                </span>
              </div>
              <p className="text-xs text-white/45">{SECTOR_LABEL[s.lead.sector]}</p>
              <p className="mt-1 whitespace-pre-wrap break-words text-sm text-white/75">{s.message || "(sin mensaje)"}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
