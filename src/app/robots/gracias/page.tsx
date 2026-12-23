import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Gracias por tu compra",
  robots: { index: false, follow: false },
};

const WHATSAPP = `https://wa.me/34633772281?text=${encodeURIComponent("Hola, he comprado un asistente de Ceronix. Mi correo de compra es: ")}`;

const PASOS = [
  ["Escríbenos", "Dinos el correo que has usado al pagar. Lo comprobamos y te mandamos el programa en un máximo de 3 días."],
  ["Instálalo", "Descomprime el archivo y haz doble clic en «Instalar». Necesitas Windows 10 u 11 de 64 bits."],
  ["Ábrelo", "Tendrás un acceso directo en el escritorio. Si te atascas, te ayudamos por el mismo chat."],
];

export default function Gracias() {
  return (
    <MotionProvider>
      <Nav />
      <main className="bg-white">
        <section className="mx-auto max-w-4xl px-6 pt-36 pb-32 md:pt-44 lg:px-10">
          <h1 className="text-5xl font-extrabold tracking-tight text-balance text-black md:text-6xl">Gracias por tu compra.</h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-black/60">Si has terminado el pago, ya solo falta que te mandemos el asistente.</p>
          <ol className="mt-14 space-y-8">
            {PASOS.map(([t, d], i) => (
              <li key={t} className="flex gap-6 border-t border-black/10 pt-6">
                <span aria-hidden="true" className="text-2xl font-extrabold text-black/30">{i + 1}</span>
                <div>
                  <h2 className="text-lg font-bold text-black">{t}</h2>
                  <p className="mt-2 leading-relaxed text-black/60">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-full bg-black px-8 py-4 font-bold text-white transition-colors hover:bg-black/80">
              Pedir mi asistente por WhatsApp
            </a>
            <a href="mailto:info@ceronix.es?subject=He%20comprado%20un%20asistente" className="font-bold text-black underline underline-offset-4">
              Prefiero el correo
            </a>
          </div>
          <p className="mt-12 text-sm text-black/60">
            Las bajas y devoluciones están en las{" "}
            <Link href="/robots/condiciones" className="text-black underline underline-offset-4">condiciones de venta</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </MotionProvider>
  );
}
