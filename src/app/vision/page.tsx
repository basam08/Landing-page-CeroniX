import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hardware from "@/components/Hardware";
import Vision from "@/components/Vision";
import MotionProvider from "@/components/MotionProvider";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Hoja de ruta y visión | Ceronix",
  description:
    "Lo que viene en Ceronix: el pago con tarjeta y la caja conectados con la web y la agenda, y nuestra visión rumbo a 2030.",
  alternates: { canonical: "https://ceronix.es/vision" },
};

export default function VisionPage() {
  return (
    <MotionProvider>
      <Nav />
      <main>
        <header className="bg-white pb-10 pt-36 md:pt-44">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="mb-3 text-sm font-semibold tracking-wide text-black/50">HOJA DE RUTA</p>
            <h1 className="max-w-3xl text-5xl font-extrabold tracking-tight text-balance text-black md:text-6xl">
              Lo que estamos construyendo.
            </h1>
          </div>
        </header>
        <Hardware />
        <Vision />
      </main>
      <Footer />
    </MotionProvider>
  );
}
