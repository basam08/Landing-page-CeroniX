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

export const PAGO_EMPLEO = enlace(process.env.PAGO_EMPLEO);
export const PAGO_RESENAS = enlace(process.env.PAGO_RESENAS);
