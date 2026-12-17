import { db } from "@/lib/prisma";
import { currentLine, requireAdmin } from "@/lib/session";
import { formatDay, formatEUR, INVOICE_LABEL, lineLabel, LINES, madridDay } from "@/lib/business";
import ConfirmButton from "../../_components/ConfirmButton";
import { Empty, field, Options, PageTitle, panel, primary, secondary, Section, Stat, Tag } from "../../_components/ui";
import {
  addFinanceEntry,
  addInvoice,
  addMaintenance,
  chargeMaintenance,
  deleteFinanceEntry,
  deleteInvoice,
  setBankBalance,
  setInvoiceStatus,
  toggleFinanceStatus,
  toggleMaintenance,
} from "./actions";

const total = (values: unknown[]) => values.reduce<number>((sum, v) => sum + Number(v), 0);

export default async function FinanzasPage() {
  await requireAdmin();
  const line = await currentLine();
  const byLine = line ? { line } : {};

  const [entries, invoices, maintenances, clients, balance] = await Promise.all([
    db().financeEntry.findMany({
      where: byLine,
      include: { client: { select: { name: true } } },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    }),
    db().invoice.findMany({ where: byLine, include: { client: { select: { name: true } } }, orderBy: { createdAt: "desc" } }),
    db().maintenance.findMany({
      where: line ? { client: { line } } : {},
      include: { client: true },
      orderBy: [{ active: "desc" }, { createdAt: "desc" }],
    }),
    db().client.findMany({ where: byLine, orderBy: { name: "asc" }, select: { id: true, name: true } }),
    db().bankBalance.findUnique({ where: { id: 1 } }),
  ]);

  const month = madridDay().slice(0, 7);
  const thisMonth = entries.filter((e) => e.date.toISOString().startsWith(month) && e.status === "cobrado");
  const income = total(thisMonth.filter((e) => e.type === "ingreso").map((e) => e.amount));
  const expense = total(thisMonth.filter((e) => e.type === "gasto").map((e) => e.amount));

  // Ingresos cobrados agrupados por cliente (lo que no tiene cliente, por concepto de línea)
  const byClient = new Map<string, number>();
  for (const e of entries) {
    if (e.type !== "ingreso" || e.status !== "cobrado") continue;
    const key = e.client?.name ?? `Sin cliente · ${lineLabel(e.line)}`;
    byClient.set(key, (byClient.get(key) ?? 0) + Number(e.amount));
  }

  const clientSelect = (
    <select name="client_id" defaultValue="" aria-label="Cliente" className={field}>
      <option value="">Sin cliente</option>
      <Options entries={clients.map((c) => [String(c.id), c.name])} />
    </select>
  );
  const lineSelect = (
    <select name="line" defaultValue={line ?? "servicios"} aria-label="Línea" className={field}>
      <Options entries={LINES.map((l) => [l.id, l.label])} />
    </select>
  );
  const grid = `${panel} mb-4 grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-4`;

  return (
    <div>
      <PageTitle title="Finanzas" hint="Control interno, no sustituye a la facturación legal." />

      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
        <Stat label="Cobrado este mes" value={formatEUR(income)} />
        <Stat label="Gastos pagados este mes" value={formatEUR(expense)} />
        <Stat label="Neto este mes" value={formatEUR(income - expense)} />
        <Stat
          label="Pendiente de cobro"
          value={formatEUR(total(invoices.filter((i) => i.status === "PENDIENTE_COBRO").map((i) => i.amount)))}
        />
        <Stat
          label="Presupuestos aprobados"
          value={formatEUR(total(invoices.filter((i) => i.status === "PRESUPUESTO_APROBADO").map((i) => i.amount)))}
        />
        <Stat
          label="Mantenimientos al mes"
          value={formatEUR(total(maintenances.filter((m) => m.active).map((m) => m.monthlyAmount)))}
        />
      </div>

      <div className={`${panel} mb-10 flex flex-wrap items-center justify-between gap-4 p-4`}>
        <div>
          <p className="text-xs text-white/45">Saldo total en el banco (no se filtra por línea)</p>
          <p className="text-2xl font-bold">{formatEUR(Number(balance?.amount ?? 0))}</p>
        </div>
        <form action={setBankBalance} className="flex gap-2">
          <input name="amount" inputMode="decimal" required placeholder="Nuevo saldo" aria-label="Nuevo saldo" className={`${field} !w-36`} />
          <button type="submit" className={secondary}>
            Actualizar
          </button>
        </form>
      </div>

      <Section title="Facturas y presupuestos">
        <form key={`f-${line}`} action={addInvoice} className={grid}>
          {clientSelect}
          <input name="concept" required placeholder="Concepto" aria-label="Concepto" className={field} />
          <input name="amount" required inputMode="decimal" placeholder="Importe (€)" aria-label="Importe" className={field} />
          <input name="number" placeholder="Nº de factura (opcional)" aria-label="Número" className={field} />
          {lineSelect}
          <select name="status" defaultValue="PRESUPUESTO_APROBADO" aria-label="Estado" className={field}>
            <Options entries={Object.entries(INVOICE_LABEL)} />
          </select>
          <button type="submit" className={`${primary} lg:justify-self-start`}>
            Añadir
          </button>
        </form>
        {invoices.length === 0 ? (
          <Empty>Todavía no hay facturas.</Empty>
        ) : (
          <ul className="space-y-2">
            {invoices.map((i) => (
              <li key={i.id} className={`${panel} flex flex-wrap items-center justify-between gap-3 px-4 py-3`}>
                <div className="min-w-0">
                  <p className="break-words text-sm font-semibold">
                    {i.number ? `${i.number} · ` : ""}
                    {i.concept}
                  </p>
                  <p className="text-xs text-white/45">
                    {i.client?.name ?? "Sin cliente"} · {lineLabel(i.line)}
                    {i.issuedAt && ` · emitida ${formatDay(i.issuedAt)}`}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold tabular-nums">{formatEUR(Number(i.amount))}</span>
                  <form action={setInvoiceStatus.bind(null, i.id)} className="flex gap-2">
                    <select key={i.status} name="status" defaultValue={i.status} aria-label="Estado" className={`${field} !w-auto`}>
                      <Options entries={Object.entries(INVOICE_LABEL)} />
                    </select>
                    <button type="submit" className={secondary}>
                      Cambiar
                    </button>
                  </form>
                  <form action={deleteInvoice.bind(null, i.id)}>
                    <ConfirmButton message="¿Borrar la factura y su cobro?" label="Borrar factura" className="px-1 text-white/30 hover:text-white/70">
                      ✕
                    </ConfirmButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Mantenimientos recurrentes">
        {clients.length === 0 ? (
          <Empty>Para añadir un mantenimiento primero hace falta un cliente (en Operaciones).</Empty>
        ) : (
          <form key={`m-${line}`} action={addMaintenance} className={grid}>
            <select name="client_id" required defaultValue="" aria-label="Cliente" className={field}>
              <option value="" disabled>
                Cliente
              </option>
              <Options entries={clients.map((c) => [String(c.id), c.name])} />
            </select>
            <input name="concept" placeholder="Concepto (Mantenimiento)" aria-label="Concepto" className={field} />
            <input name="amount" required inputMode="decimal" placeholder="Cuota al mes (€)" aria-label="Cuota" className={field} />
            <button type="submit" className={`${primary} lg:justify-self-start`}>
              Añadir
            </button>
          </form>
        )}
        <ul className="space-y-2">
          {maintenances.map((m) => (
            <li key={m.id} className={`${panel} flex flex-wrap items-center justify-between gap-3 px-4 py-3`}>
              <p className="text-sm">
                <span className="font-semibold">{m.client.name}</span>{" "}
                <span className="text-white/45">
                  · {m.concept} · {formatEUR(Number(m.monthlyAmount))}/mes
                </span>
              </p>
              <div className="flex gap-2">
                {m.active && (
                  <form action={chargeMaintenance.bind(null, m.id)}>
                    <button type="submit" className={secondary}>
                      Apuntar cobro del mes
                    </button>
                  </form>
                )}
                <form action={toggleMaintenance.bind(null, m.id)}>
                  <button type="submit" className={secondary}>
                    {m.active ? "Pausar" : "Activar"}
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Ingresos por cliente o proyecto">
        {byClient.size === 0 ? (
          <Empty>Sin ingresos cobrados todavía.</Empty>
        ) : (
          <ul className={`${panel} divide-y divide-white/10`}>
            {[...byClient.entries()]
              .sort((a, b) => b[1] - a[1])
              .map(([name, amount]) => (
                <li key={name} className="flex justify-between gap-3 px-4 py-2.5 text-sm">
                  <span>{name}</span>
                  <span className="tabular-nums">{formatEUR(amount)}</span>
                </li>
              ))}
          </ul>
        )}
      </Section>

      <Section title="Movimientos (ingresos y gastos operativos)">
        <form key={`e-${line}`} action={addFinanceEntry} className={grid}>
          <input type="date" name="date" required defaultValue={madridDay()} aria-label="Fecha" className={field} />
          <select name="type" defaultValue="gasto" aria-label="Tipo" className={field}>
            <option value="ingreso">Ingreso</option>
            <option value="gasto">Gasto</option>
          </select>
          <input name="amount" required inputMode="decimal" placeholder="Importe (€)" aria-label="Importe" className={field} />
          <input name="concept" required placeholder="Concepto" aria-label="Concepto" className={field} />
          {clientSelect}
          {lineSelect}
          <input name="payment_method" placeholder="Método de pago" aria-label="Método de pago" className={field} />
          <select name="status" defaultValue="cobrado" aria-label="Estado" className={field}>
            <option value="cobrado">Cobrado / pagado</option>
            <option value="pendiente">Pendiente</option>
          </select>
          <button type="submit" className={`${primary} lg:justify-self-start`}>
            Añadir
          </button>
        </form>

        {entries.length === 0 ? (
          <Empty>Todavía no hay movimientos.</Empty>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-white/[0.04] text-xs text-white/45">
                  {["Fecha", "Concepto", "Línea", "Importe", "Estado", ""].map((h) => (
                    <th key={h} className="px-3 py-2.5 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map((e) => (
                  <tr key={e.id} className="border-t border-white/10">
                    <td className="whitespace-nowrap px-3 py-2.5 text-white/60">{formatDay(e.date)}</td>
                    <td className="px-3 py-2.5">
                      {e.concept}
                      {e.client && <span className="text-white/40"> · {e.client.name}</span>}
                    </td>
                    <td className="px-3 py-2.5 text-white/55">{lineLabel(e.line)}</td>
                    <td className={`whitespace-nowrap px-3 py-2.5 font-semibold tabular-nums ${e.type === "gasto" ? "text-red-400" : ""}`}>
                      {e.type === "gasto" ? "-" : ""}
                      {formatEUR(Number(e.amount))}
                    </td>
                    <td className="px-3 py-2.5">
                      {e.invoiceId ? (
                        <Tag>Factura</Tag>
                      ) : (
                        <form action={toggleFinanceStatus.bind(null, e.id)}>
                          <button
                            type="submit"
                            className="rounded-full border border-white/25 px-2.5 py-1 text-xs font-semibold text-white/70 hover:border-white/50"
                          >
                            {e.status === "pendiente" ? "Pendiente" : e.type === "gasto" ? "Pagado" : "Cobrado"}
                          </button>
                        </form>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      {!e.invoiceId && (
                        <form action={deleteFinanceEntry.bind(null, e.id)}>
                          <ConfirmButton message="¿Borrar este movimiento?" label="Borrar" className="text-white/30 hover:text-white/70">
                            ✕
                          </ConfirmButton>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>
    </div>
  );
}
