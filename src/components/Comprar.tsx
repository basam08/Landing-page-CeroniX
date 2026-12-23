import Link from "next/link";
import type { Pago } from "@/lib/pagos";

const BOTON = "shrink-0 rounded-full bg-black px-8 py-4 text-center font-bold text-white transition-colors hover:bg-black/80";

// Precio y botón de pago de Stripe. Sin enlace real, el botón lleva a escribirnos.
export default function Comprar({ pago, precio, detalle, boton }: { pago: Pago | null; precio: string; detalle: string; boton: string }) {
  return (
    <div className="mt-12 flex flex-col gap-6 rounded-3xl bg-neutral-100 p-8 md:flex-row md:items-center md:justify-between md:p-10">
      <div>
        <p className="text-4xl font-extrabold tracking-tight text-black">{precio}</p>
        <p className="mt-2 leading-relaxed text-black/60">{detalle}</p>
        <Link href="/robots/condiciones" className="mt-2 inline-block text-sm text-black/60 underline underline-offset-4">
          Condiciones, baja y devoluciones
        </Link>
        {!pago && <p className="mt-2 text-sm text-black/60">Todavía en pruebas. Escríbenos y te avisamos cuando se pueda comprar.</p>}
        {pago?.prueba && <p className="mt-2 text-sm font-semibold text-amber-800">Enlace de prueba: solo se ve en local y no cobra dinero real.</p>}
      </div>
      {pago ? (
        <a href={pago.url} className={BOTON}>
          {boton}
        </a>
      ) : (
        <Link href="/#contacto" className={BOTON}>
          Me interesa
        </Link>
      )}
    </div>
  );
}
