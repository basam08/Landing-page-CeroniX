import Link from "next/link";
import { GARANTIA, VER_BORRADORES } from "@/lib/flags";
import Borrador from "./Borrador";
import Reveal from "./Reveal";

// [DECIDE BASAM] Garantía de ejecución. Es una promesa de entrega, no de resultados.
// Apagada mientras NEXT_PUBLIC_GARANTIA esté vacía.
const TEXTOS = {
  1: "No vendemos humo ni promesas mágicas: te garantizamos tu sistema funcionando y conectado a tu calendario real en 14 días, o te devolvemos el 100 % de tu inversión.",
  2: "Si en 14 días tu sistema no está funcionando y conectado a tu calendario, te devolvemos lo pagado por el arranque, según las condiciones.",
} as const;

export default function Guarantee() {
  const variantes: (1 | 2)[] = GARANTIA ? [GARANTIA] : VER_BORRADORES ? [1, 2] : [];
  if (variantes.length === 0) return null;

  return (
    <section aria-label="Garantía de ejecución" className="bg-white pb-24 md:pb-32">
      <div className="mx-auto max-w-4xl space-y-6 px-6 lg:px-10">
        {variantes.map((v) => (
          <Reveal key={v}>
            <div className="rounded-3xl border border-black/10 bg-black p-8 text-white md:p-10">
              {!GARANTIA && <Borrador>{`[DECIDE BASAM] variante ${v}`}</Borrador>}
              <p className="mb-3 text-sm font-semibold tracking-wide text-white/50">GARANTÍA DE EJECUCIÓN</p>
              <p className="text-xl font-bold leading-snug md:text-2xl">{TEXTOS[v]}</p>
              <p className="mt-4 text-sm text-white/55">
                Hablamos de entregarte el sistema funcionando, no de ventas, citas ni resultados.{" "}
                <Link href="/condiciones-garantia" className="font-semibold text-white underline underline-offset-4">
                  Ver condiciones
                </Link>
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
