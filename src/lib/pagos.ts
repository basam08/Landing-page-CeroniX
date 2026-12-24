// Precios que se enseñan. Si cambian aquí, cambiar también Stripe y /robots/condiciones.
export const PRECIO_EMPLEO = { precio: "29 €", detalle: "Un solo pago, impuestos incluidos." };
export const PRECIO_RESENAS = { precio: "29 € al mes", detalle: "Más 99 € de instalación, una sola vez. Impuestos incluidos." };

// Enlaces de pago de Stripe (son públicos, no llevan claves). Sin enlace se ve el precio, pero no el botón de compra.
// Los de prueba solo se ven en local: en la web publicada nadie debe creer que ha comprado.
function enlace(v: string | undefined) {
  if (!v?.startsWith("https://buy.stripe.com/")) return null;
  const prueba = v.startsWith("https://buy.stripe.com/test_");
  if (prueba && process.env.NODE_ENV === "production") return null;
  return { url: v, prueba };
}

export type Pago = NonNullable<ReturnType<typeof enlace>>;

// Las variables de entorno solo hacen falta para probar otro enlace en local.
export const PAGO_EMPLEO = enlace(process.env.PAGO_EMPLEO || "https://buy.stripe.com/dRmfZh3Np3Oo4Rn7KF5os00");
export const PAGO_RESENAS = enlace(process.env.PAGO_RESENAS || "https://buy.stripe.com/cNibJ12Jl4Ss1Fb3up5os01");

// Guías gratuitas. Se generan con ceronix-productos/guias/crear.mjs
export const GUIA_EMPLEO = "/guias/guia-asistente-empleo.pdf";
export const GUIA_RESENAS = "/guias/guia-asistente-resenas.pdf";
