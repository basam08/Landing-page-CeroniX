"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { dayToDate, isDay, isLine, madridDay, parseAmount, text } from "@/lib/business";
import type { InvoiceStatus } from "@/generated/prisma/enums";

const refresh = () => revalidatePath("/admin", "layout");

const positive = (v: unknown) => {
  const n = parseAmount(v);
  return n !== null && n > 0 && n < 1e9 ? n : null;
};

async function clientOrNull(value: unknown) {
  const id = Number(value);
  return id > 0 ? db().client.findUnique({ where: { id } }) : null;
}

export async function addFinanceEntry(formData: FormData) {
  await requireAdmin();
  const date = formData.get("date");
  const amount = positive(formData.get("amount"));
  const concept = text(formData, "concept", 200);
  if (!isDay(date) || !amount || !concept) return;

  const client = await clientOrNull(formData.get("client_id"));
  const line = formData.get("line");
  await db().financeEntry.create({
    data: {
      date: dayToDate(date),
      type: formData.get("type") === "gasto" ? "gasto" : "ingreso",
      amount,
      concept,
      paymentMethod: text(formData, "payment_method", 80),
      status: formData.get("status") === "cobrado" ? "cobrado" : "pendiente",
      line: isLine(line) ? line : (client?.line ?? "servicios"),
      clientId: client?.id ?? null,
    },
  });
  refresh();
}

// Los movimientos que vienen de una factura se cambian desde la factura
export async function toggleFinanceStatus(id: number) {
  await requireAdmin();
  const entry = await db().financeEntry.findUnique({ where: { id } });
  if (!entry || entry.invoiceId) return;
  await db().financeEntry.update({
    where: { id },
    data: { status: entry.status === "cobrado" ? "pendiente" : "cobrado" },
  });
  refresh();
}

export async function deleteFinanceEntry(id: number) {
  await requireAdmin();
  await db().financeEntry.deleteMany({ where: { id, invoiceId: null } });
  refresh();
}

export async function setBankBalance(formData: FormData) {
  await requireAdmin();
  const amount = parseAmount(formData.get("amount"));
  if (amount === null || Math.abs(amount) >= 1e9) return;
  await db().bankBalance.upsert({
    where: { id: 1 },
    create: { id: 1, amount },
    update: { amount, updatedAt: new Date() },
  });
  refresh();
}

/** Cambia la factura y, con ella, su ingreso: solo existe mientras está cobrada */
export async function setInvoiceStatus(id: number, formData: FormData) {
  await requireAdmin();
  const status = String(formData.get("status")) as InvoiceStatus;
  if (!["PRESUPUESTO_APROBADO", "PENDIENTE_COBRO", "COBRADA"].includes(status)) return;

  await db().$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM invoices WHERE id = ${id} FOR UPDATE`;
    const invoice = await tx.invoice.findUnique({ where: { id }, include: { entry: true } });
    if (!invoice) return;
    const today = dayToDate(madridDay());

    await tx.invoice.update({
      where: { id },
      data: {
        status,
        issuedAt: status === "PRESUPUESTO_APROBADO" ? null : (invoice.issuedAt ?? today),
        paidAt: status === "COBRADA" ? (invoice.paidAt ?? today) : null,
      },
    });
    if (status === "COBRADA" && !invoice.entry) {
      await tx.financeEntry.create({
        data: {
          date: today,
          type: "ingreso",
          amount: invoice.amount,
          concept: invoice.number ? `Factura ${invoice.number} · ${invoice.concept}` : invoice.concept,
          status: "cobrado",
          line: invoice.line,
          clientId: invoice.clientId,
          invoiceId: invoice.id,
        },
      });
    } else if (status !== "COBRADA" && invoice.entry) {
      await tx.financeEntry.delete({ where: { id: invoice.entry.id } });
    }
  });
  refresh();
}

export async function addInvoice(formData: FormData) {
  await requireAdmin();
  const amount = positive(formData.get("amount"));
  const concept = text(formData, "concept", 200);
  if (!amount || !concept) return;
  const client = await clientOrNull(formData.get("client_id"));
  const line = formData.get("line");

  const invoice = await db().invoice.create({
    data: {
      amount,
      concept,
      number: text(formData, "number", 40),
      line: isLine(line) ? line : (client?.line ?? "servicios"),
      clientId: client?.id ?? null,
    },
  });
  await setInvoiceStatus(invoice.id, formData);
  refresh();
}

export async function deleteInvoice(id: number) {
  await requireAdmin();
  await db().$transaction([
    db().financeEntry.deleteMany({ where: { invoiceId: id } }),
    db().invoice.delete({ where: { id } }),
  ]);
  refresh();
}

export async function addMaintenance(formData: FormData) {
  await requireAdmin();
  const amount = positive(formData.get("amount"));
  const client = await clientOrNull(formData.get("client_id"));
  if (!amount || !client) return;
  await db().maintenance.create({
    data: { clientId: client.id, monthlyAmount: amount, concept: text(formData, "concept", 200) ?? "Mantenimiento" },
  });
  refresh();
}

export async function toggleMaintenance(id: number) {
  await requireAdmin();
  const m = await db().maintenance.findUnique({ where: { id } });
  if (!m) return;
  await db().maintenance.update({ where: { id }, data: { active: !m.active } });
  refresh();
}

/** Apunta el cobro de este mes, una sola vez */
export async function chargeMaintenance(id: number) {
  await requireAdmin();
  const today = madridDay();
  await db().$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM maintenances WHERE id = ${id} FOR UPDATE`;
    const m = await tx.maintenance.findUnique({ where: { id }, include: { client: true } });
    if (!m || !m.active) return;
    // La marca del final identifica cuota y mes, aunque luego cambie el nombre del cliente
    const mark = `${today.slice(0, 7)} (#${m.id})`;
    const concept = `${m.concept} · ${m.client.name} · ${mark}`;
    if (await tx.financeEntry.findFirst({ where: { concept: { endsWith: mark }, type: "ingreso" } })) return;
    await tx.financeEntry.create({
      data: {
        date: dayToDate(today),
        type: "ingreso",
        amount: m.monthlyAmount,
        concept,
        status: "cobrado",
        line: m.client.line,
        clientId: m.clientId,
      },
    });
  });
  refresh();
}
