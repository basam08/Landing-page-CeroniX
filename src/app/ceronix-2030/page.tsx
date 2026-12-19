import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import SectionFade from "@/components/SectionFade";

const TITLE = "Ceronix 2030: el sistema completo para negocios locales";
const DESCRIPTION =
  "Hacia dónde va Ceronix: que a un negocio local le encuentren, le reserven, atienda mejor y sus clientes vuelvan. Objetivos por etapas, sin prometer posiciones.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/ceronix-2030" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/ceronix-2030",
    type: "website",
    locale: "es_ES",
    siteName: "Ceronix",
    images: ["/logo-ceronix.png"],
  },
};

const JOURNEY = [
  { verb: "Te encuentran", text: "En Google, en Google Maps y en las respuestas de las IA. Con datos claros y los mismos en todas partes." },
  { verb: "Reservan", text: "Desde la web, por WhatsApp o con el QR y la placa NFC del local. La cita entra en tu agenda." },
  { verb: "Les atiendes", text: "Respuestas automáticas a lo de siempre, tu panel y, más adelante, la caja y el datáfono conectados." },
  { verb: "Vuelven", text: "Tarjeta de sellos en el móvil, recordatorios y novedades para quien haya dado permiso." },
];

const PILLARS = [
  { tag: "SEO", title: "Google", text: "Páginas útiles para búsquedas concretas, como un servicio y una zona. Rápidas y pensadas para el móvil." },
  { tag: "GEO", title: "Respuestas de las IA", text: "Información clara y coherente para ChatGPT, Gemini, Claude o Perplexity, y menciones reales fuera de tu web." },
  { tag: "ASO", title: "Tiendas de apps", text: "Fichas claras en App Store y Google Play. Empezamos por nuestras propias apps." },
  { tag: "MAPS", title: "Google Maps", text: "Ficha completa, fotos reales y reseñas pedidas a todos los clientes, sin regalos a cambio." },
];

const STAGES = [
  { year: "2026 – 2027", title: "Una base sólida", text: "Un solo sector: peluquerías y belleza. Web, reservas, ficha de Google, QR y NFC en el cristal, y la primera tarjeta de sellos con un local real." },
  { year: "2028", title: "Un sistema que se repite", text: "La misma instalación para cada local, un panel con sus métricas y el módulo de visibilidad." },
  { year: "2029", title: "Crecer con cuidado", text: "Un segundo sector, colaboradores e informes mensuales automáticos." },
  { year: "2030", title: "Todo el recorrido, en un sitio", text: "Encontrar, reservar, atender y volver dentro del mismo sistema, con mediciones propias y casos reales publicados." },
];

function BottomFade() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-32 rotate-180 md:h-44">
      <SectionFade from="white" short />
    </div>
  );
}

export default function Ceronix2030() {
  return (
    <MotionProvider>
      <Nav />
      <main>
        <section className="bg-white pt-36 pb-16 md:pt-48 md:pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal className="max-w-4xl">
              <p className="mb-4 text-sm font-semibold tracking-wide text-black/50">CERONIX 2030</p>
              <h1 className="text-5xl font-extrabold tracking-tight text-balance text-black md:text-7xl">
                De que te encuentren a que vuelvan.
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-black/60">
                Ceronix nació en Madrid en julio de 2026. Queremos llegar a 2030 con un sistema completo para negocios
                locales. Esto es lo que vamos a construir, paso a paso.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden bg-black pt-44 pb-48 text-white md:pt-60 md:pb-64">
          <SectionFade from="white" short />
          <BottomFade />
          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal className="mb-16 max-w-2xl">
              <p className="mb-3 text-sm font-semibold tracking-wide text-white/50">EL SISTEMA COMPLETO</p>
              <h2 className="text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
                Cuatro momentos. Un solo sistema.
              </h2>
            </Reveal>
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {JOURNEY.map((j, i) => (
                <li key={j.verb}>
                  <Reveal delay={i * 0.15} className="h-full rounded-3xl border border-white/15 bg-white/5 p-7">
                    <p className="mb-10 text-5xl font-extrabold tabular-nums text-white/25">{i + 1}</p>
                    <h3 className="mb-3 text-2xl font-bold">{j.verb}</h3>
                    <p className="leading-relaxed text-white/65">{j.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal className="mt-10">
              <Link
                href="/#tarjeta-de-sellos"
                className="inline-flex rounded-full bg-white px-7 py-4 text-sm font-bold text-black transition-colors hover:bg-white/85"
              >
                Prueba la tarjeta de sellos →
              </Link>
            </Reveal>
          </div>
        </section>

        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal className="mb-16 max-w-3xl">
              <p className="mb-3 text-sm font-semibold tracking-wide text-black/50">VISIBILIDAD</p>
              <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black md:text-5xl">
                Estar donde tus clientes preguntan.
              </h2>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2">
              {PILLARS.map((p, i) => (
                <Reveal key={p.tag} delay={(i % 2) * 0.12} className="rounded-3xl border border-black/10 p-8">
                  <p className="mb-6 w-fit rounded-full bg-black px-3 py-1 text-xs font-bold tracking-widest text-white">
                    {p.tag}
                  </p>
                  <h3 className="mb-2 text-2xl font-bold text-black">{p.title}</h3>
                  <p className="leading-relaxed text-black/60">{p.text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10 rounded-3xl bg-neutral-100 p-8 md:p-10">
              <h3 className="mb-3 text-xl font-bold text-black">Lo que no vamos a prometer</h3>
              <p className="max-w-3xl leading-relaxed text-black/65">
                Nadie controla qué puesto da Google ni a quién recomienda una IA. Nosotros mejoramos tu visibilidad, la
                medimos y te enseñamos qué ha cambiado. Puede tardar semanas o meses.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden bg-black pt-44 pb-48 text-white md:pt-60 md:pb-64">
          <SectionFade from="white" short />
          <BottomFade />
          <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10">
            <Reveal className="mb-16">
              <p className="mb-3 text-sm font-semibold tracking-wide text-white/50">EL CAMINO</p>
              <h2 className="text-4xl font-extrabold tracking-tight text-balance md:text-5xl">Paso a paso hasta 2030.</h2>
              <p className="mt-5 text-lg text-white/60">Son objetivos, no resultados. Si algo cambia, lo cambiaremos aquí.</p>
            </Reveal>
            <ol className="relative space-y-12 border-l border-white/20 pl-8 md:pl-12">
              {STAGES.map((s) => (
                <li key={s.year} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[39px] top-1 h-3.5 w-3.5 rounded-full bg-white ring-4 ring-black md:-left-[55px]"
                  />
                  <Reveal>
                    <p className="mb-2 text-sm font-bold tracking-widest text-white/50">{s.year}</p>
                    <h3 className="mb-2 text-2xl font-bold">{s.title}</h3>
                    <p className="text-lg leading-relaxed text-white/65">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-24 md:py-32">
          <Reveal className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black md:text-5xl">
              ¿Tienes un negocio local?
            </h2>
            <p className="mt-6 text-lg text-black/60">Cuéntanos cómo trabajas hoy y vemos por dónde empezar.</p>
            <Link
              href="/#contacto"
              className="mt-9 inline-flex rounded-full bg-black px-8 py-4 font-bold text-white transition-colors hover:bg-black/80"
            >
              Cuéntanos tu caso
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </MotionProvider>
  );
}
