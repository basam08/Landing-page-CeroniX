// Interruptores de la web. Todo lo que promete algo (garantía, chat de prueba,
// seguridad y RGPD) nace apagado y solo se enciende cuando Basam lo confirma.
// Las NEXT_PUBLIC_* se fijan al compilar: hay que nombrarlas tal cual.

const on = (v: string | undefined) => v === "true" || v === "1";

// Solo para revisar en local: enseña los borradores marcados como tales.
// No se pone nunca en Vercel.
export const VER_BORRADORES = on(process.env.NEXT_PUBLIC_VER_BORRADORES);

// [DECIDE BASAM] Garantía de ejecución: "1", "2" o vacío (apagada).
const g = process.env.NEXT_PUBLIC_GARANTIA;
export const GARANTIA: 1 | 2 | null = g === "1" ? 1 : g === "2" ? 2 : null;

// Chat de prueba con un negocio de ejemplo (necesita ANTHROPIC_API_KEY y la tabla demo_chat_uso).
export const DEMO_CHAT = on(process.env.NEXT_PUBLIC_DEMO_CHAT);

// [REVISAR CON GESTOR O ABOGADO] Bloque «Seguridad, contratos y RGPD».
export const BLOQUE_SEGURIDAD = on(process.env.NEXT_PUBLIC_BLOQUE_SEGURIDAD);
