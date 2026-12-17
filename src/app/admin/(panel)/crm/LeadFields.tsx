import { field, Options } from "../../_components/ui";
import { LINES, SECTOR_LABEL, SOURCE_LABEL } from "@/lib/business";
import type { Lead } from "@/generated/prisma/client";

export default function LeadFields({ lead, line }: { lead?: Lead; line?: string | null }) {
  return (
    <>
      <input name="name" defaultValue={lead?.name ?? ""} placeholder="Nombre" aria-label="Nombre" className={field} />
      <input name="company" defaultValue={lead?.company ?? ""} placeholder="Empresa" aria-label="Empresa" className={field} />
      <input type="email" name="email" defaultValue={lead?.email ?? ""} placeholder="Email" aria-label="Email" className={field} />
      <input name="phone" defaultValue={lead?.phone ?? ""} placeholder="Teléfono / WhatsApp" aria-label="Teléfono" className={field} />
      <select name="sector" defaultValue={lead?.sector ?? "OTRO"} aria-label="Sector" className={field}>
        <Options entries={Object.entries(SECTOR_LABEL)} />
      </select>
      <select name="source" defaultValue={lead?.source ?? "WHATSAPP"} aria-label="Origen" className={field}>
        <Options entries={Object.entries(SOURCE_LABEL)} />
      </select>
      <select name="line" defaultValue={lead?.line ?? line ?? "servicios"} aria-label="Línea" className={field}>
        <Options entries={LINES.map((l) => [l.id, l.label])} />
      </select>
      <input
        name="budget"
        inputMode="decimal"
        defaultValue={lead?.budget ? String(lead.budget).replace(".", ",") : ""}
        placeholder="Presupuesto estimado (€)"
        aria-label="Presupuesto estimado"
        className={field}
      />
    </>
  );
}
