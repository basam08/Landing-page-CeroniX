// Nombres y utilidades comunes del panel. Sin acceso a la base de datos.
import type {
  ActivityKind,
  InvoiceStatus,
  LeadSource,
  LeadStage,
  ProjectStatus,
  Sector,
  ServiceStatus,
} from "@/generated/prisma/enums";

export const LINES = [
  { id: "servicios", label: "Agencia Ceronix" },
  { id: "mentemprende", label: "Mentemprende" },
  { id: "marca_personal", label: "Marca Personal" },
] as const;

export type LineId = (typeof LINES)[number]["id"];

export const isLine = (v: unknown): v is LineId => LINES.some((l) => l.id === v);
export const lineLabel = (id: string | null) => LINES.find((l) => l.id === id)?.label ?? "Sin línea";

export const STAGE_LABEL: Record<LeadStage, string> = {
  ENTRANTE: "Lead Entrante (Web/WhatsApp)",
  CUALIFICADO: "Cualificado",
  DEMO_ENVIADA: "Demo Previa Enviada",
  LLAMADA: "Llamada Agendada",
  PROPUESTA: "Propuesta",
  GANADO: "Cerrado Ganado",
  PERDIDO: "Cerrado Perdido",
};
export const STAGES = Object.keys(STAGE_LABEL) as LeadStage[];

export const SECTOR_LABEL: Record<Sector, string> = {
  B2B: "B2B/Consultoría",
  LOCAL: "Servicios Locales",
  REAL_ESTATE: "Real Estate",
  EMPRESARIOS: "Empresarios",
  INFOPRODUCTOS: "Infoproductos",
  OTRO: "Otro",
};
export const SECTORS = Object.keys(SECTOR_LABEL) as Sector[];

export const SOURCE_LABEL: Record<LeadSource, string> = {
  WEB: "Formulario web",
  WHATSAPP: "WhatsApp",
  OTRO: "Otro",
};

export const ACTIVITY_LABEL: Record<ActivityKind, string> = {
  NOTA: "Nota",
  LLAMADA: "Llamada",
  WHATSAPP: "WhatsApp",
  EMAIL: "Email",
  DEMO: "Demo enviada",
  ETAPA: "Cambio de fase",
};

export const SERVICE_LABEL: Record<ServiceStatus, string> = {
  ACTIVO: "Activo",
  PAUSADO: "Pausado",
  FINALIZADO: "Finalizado",
};

export const PROJECT_LABEL: Record<ProjectStatus, string> = {
  ARRANQUE: "Arranque",
  MANTENIMIENTO: "Mantenimiento",
  PAUSADO: "Pausado",
  CERRADO: "Cerrado",
};

export const INVOICE_LABEL: Record<InvoiceStatus, string> = {
  PRESUPUESTO_APROBADO: "Presupuesto aprobado",
  PENDIENTE_COBRO: "Emitida, pendiente de cobro",
  COBRADA: "Cobrada",
};

// Hitos del arranque en 2 semanas (días contados desde el cierre, el día 1 incluido)
export const ONBOARDING = [
  { position: 1, title: "Web Hub", startDay: 1, endDay: 3, tasks: ["Montar el Web Hub"] },
  {
    position: 2,
    title: "Motor de Crecimiento",
    startDay: 4,
    endDay: 8,
    tasks: ["Conectar WhatsApp", "Conectar el calendario", "Configurar el filtro cotizador"],
  },
  { position: 3, title: "Pruebas e integraciones", startDay: 9, endDay: 12, tasks: ["Probar el sistema", "Cerrar las integraciones"] },
  { position: 4, title: "Entrega y paso a mantenimiento", startDay: 14, endDay: 14, tasks: ["Entregar al cliente", "Pasar a mantenimiento"] },
];

// --- Fechas. Las columnas de solo fecha se guardan como medianoche UTC ---

export const madridDay = (date = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(date);

export const isDay = (v: unknown): v is string =>
  typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

export const dayToDate = (day: string) => new Date(`${day}T00:00:00.000Z`);
export const dateToDay = (date: Date) => date.toISOString().slice(0, 10);

export function addDays(day: string, n: number) {
  const d = dayToDate(day);
  d.setUTCDate(d.getUTCDate() + n);
  return dateToDay(d);
}

/** Lunes de la semana en la que cae el día */
export const weekStart = (day: string) => addDays(day, -((dayToDate(day).getUTCDay() + 6) % 7));

export const formatDay = (date: Date | null) =>
  date ? date.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "—";

export const formatEUR = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });

/** Acepta "1200", "1.200,50" o "1200.50". Devuelve null si no es un número. */
export function parseAmount(v: unknown): number | null {
  let s = String(v ?? "").trim().replace(/[€\s]/g, "");
  if (!s) return null;
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  // "1.500" sin coma son mil quinientos, no uno y medio
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function whatsappLink(phone: string | null) {
  let digits = (phone ?? "").replace(/\D/g, "").replace(/^00/, "");
  if (digits.length === 9) digits = `34${digits}`; // número español sin prefijo
  return digits.length >= 8 ? `https://wa.me/${digits}` : null;
}

/** Texto de un formulario: recortado, con tope y null si está vacío */
export function text(formData: FormData, name: string, max = 500): string | null {
  const v = String(formData.get(name) ?? "").trim().slice(0, max);
  return v || null;
}

export const httpUrl = (v: string | null) => (v && /^https?:\/\/\S+$/i.test(v) ? v : null);
