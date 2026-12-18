import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Borrador from "@/components/Borrador";
import { GARANTIA, VER_BORRADORES } from "@/lib/flags";

// [REVISAR CON GESTOR O ABOGADO] Borrador de condiciones. Basam rellena los huecos;
// el texto legal lo valida un gestor o abogado. No existe en la web mientras la garantía esté apagada.
export const metadata: Metadata = {
  title: "Condiciones de la garantía de ejecución | Ceronix",
  robots: { index: false, follow: false },
};

function Hueco({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-amber-100 px-1.5 font-semibold text-amber-900">[RELLENAR: {children}]</span>;
}

export default function CondicionesGarantia() {
  if (!GARANTIA && !VER_BORRADORES) notFound();

  return (
    <>
      <Nav />
      <main className="bg-white pb-24 pt-32">
        <article className="mx-auto max-w-3xl space-y-8 px-6 text-black/75 leading-relaxed">
          <Borrador>[REVISAR CON GESTOR O ABOGADO]</Borrador>
          <h1 className="text-4xl font-extrabold tracking-tight text-black">Condiciones de la garantía de ejecución</h1>
          <p>
            Esta garantía cubre la <strong>entrega</strong> de tu sistema. No cubre ventas, citas, alcance ni ningún
            otro resultado de negocio.
          </p>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black">1. Qué significa «funcionando y conectado»</h2>
            <p>
              Consideramos el sistema entregado cuando: <Hueco>lista de comprobaciones, por ejemplo: la web publicada en tu
              dominio, las reservas entran en tu calendario real y los mensajes de WhatsApp reciben respuesta</Hueco>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black">2. Cuándo empiezan los 14 días</h2>
            <p>
              Los 14 días empiezan cuando nos entregas todos los accesos y materiales de la lista de arranque. Tienes{" "}
              <Hueco>plazo máximo para entregar accesos y materiales</Hueco> para hacerlo; si pasa ese plazo, la garantía{" "}
              <Hueco>qué ocurre</Hueco>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black">3. Qué queda fuera</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Retrasos de terceros: verificaciones de Meta o WhatsApp, Google, el registro o la configuración del dominio.</li>
              <li>Cambios de alcance pedidos después de empezar.</li>
              <li><Hueco>otros casos</Hueco></li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-black">4. Qué se devuelve, cuándo y cómo</h2>
            <p>
              Importe que se devuelve: <Hueco>por ejemplo, lo pagado por el arranque</Hueco>. Plazo:{" "}
              <Hueco>días desde que lo pides</Hueco>. Medio: <Hueco>transferencia u otro</Hueco>. Cómo pedirlo:{" "}
              <Hueco>email o WhatsApp</Hueco>.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
