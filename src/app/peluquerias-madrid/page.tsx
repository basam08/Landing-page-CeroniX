import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";

const PAGE_URL = "https://ceronix.es/peluquerias-madrid";
const TITLE = "Web y reservas para peluquerías en Madrid | Ceronix";
const DESCRIPTION =
  "Web con reservas online, respuestas por WhatsApp y QR o NFC para peluquerías y centros de belleza en Madrid. Qué incluye y qué necesitas para empezar.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/peluquerias-madrid" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/peluquerias-madrid",
    type: "website",
    locale: "es_ES",
    siteName: "Ceronix",
    images: ["/logo-ceronix.png"],
  },
};

const PARTS = [
  { title: "Web con tus servicios", text: "Servicios, horario, fotos tuyas y cómo llegar. Pensada para verse bien en el móvil." },
  { title: "Reservas en tu agenda", text: "La clienta elige servicio y hora, y la cita entra en tu calendario. También fuera de tu horario." },
  { title: "Respuestas por WhatsApp", text: "Contesta las preguntas de siempre: horario, servicios y citas. Si hace falta una persona, te toca a ti." },
  { title: "QR y NFC en el cristal", text: "Quien pasa por delante con el local cerrado puede reservar o ver tu ficha de Google con el móvil." },
  { title: "Panel para ti", text: "Un sitio donde ver tus citas sin ir saltando de una app a otra." },
];

const NEEDS = [
  "La lista de servicios, con su duración y su precio.",
  "Tu horario y el de cada profesional.",
  "Fotos reales del local y de tus trabajos, con permiso de quien salga en ellas.",
  "Acceso a tu ficha de Google, si ya la tienes.",
];

const FAQS = [
  {
    q: "¿Tengo que cambiar la agenda que uso ahora?",
    a: "Depende de cuál sea. Antes de empezar miramos si se puede conectar con la tuya y te lo decimos claro. Si no se puede, te explicamos las alternativas y decides tú.",
  },
  {
    q: "¿Cuánto tarda?",
    a: "La primera versión está en torno a 2 semanas; el plazo puede variar según el proyecto y lo que tarden en llegar los textos y las fotos.",
  },
  {
    q: "¿Voy a salir el primero en Google?",
    a: "No podemos prometerlo, ni nosotros ni nadie. Preparamos bien la web y tu ficha de Google, medimos tu visibilidad y te enseñamos cómo cambia.",
  },
  {
    q: "¿Mis clientas sabrán que les contesta una IA?",
    a: "Sí. El asistente tiene que decirlo al empezar, y siempre debe poder seguir una persona.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Web y reservas para peluquerías y centros de belleza",
      serviceType: "Diseño web y sistema de reservas",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": "https://ceronix.es/#organization" },
      areaServed: { "@type": "City", name: "Madrid" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function PeluqueriasMadrid() {
  return (
    <MotionProvider>
      <Nav />
      <main className="bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <section className="mx-auto max-w-7xl px-6 pt-36 pb-16 md:pt-48 lg:px-10">
          <Reveal className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold tracking-wide text-black/50">PELUQUERÍAS Y BELLEZA · MADRID</p>
            <h1 className="text-5xl font-extrabold tracking-tight text-balance text-black md:text-6xl">
              Web y reservas para peluquerías en Madrid.
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-black/60">
              Con las manos ocupadas no puedes coger el teléfono. Montamos una web donde tus clientas reservan solas y
              la cita entra en tu agenda.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/#contacto"
                className="rounded-full bg-black px-8 py-4 font-bold text-white transition-colors hover:bg-black/80"
              >
                Cuéntanos tu caso
              </Link>
              <Link
                href="/#clientes"
                className="rounded-full border border-black/20 px-8 py-4 font-bold text-black transition-colors hover:border-black"
              >
                Ver clientes
              </Link>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <Reveal className="mb-12">
            <h2 className="text-4xl font-extrabold tracking-tight text-black">Qué incluye</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.1} className="rounded-3xl border border-black/10 p-8">
                <h3 className="mb-3 text-xl font-bold text-black">{p.title}</h3>
                <p className="leading-relaxed text-black/60">{p.text}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2} className="rounded-3xl bg-black p-8 text-white">
              <p className="mb-3 text-xs font-bold tracking-widest text-white/60">PRÓXIMAMENTE</p>
              <h3 className="mb-3 text-xl font-bold">Tarjeta de sellos en el móvil</h3>
              <p className="mb-5 leading-relaxed text-white/65">Diez visitas y un corte gratis, o el premio que tú elijas.</p>
              <Link href="/#tarjeta-de-sellos" className="text-sm font-bold underline underline-offset-4">
                Prueba el ejemplo
              </Link>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <Reveal className="rounded-3xl bg-neutral-100 p-8 md:p-12">
            <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-black">Qué necesitamos de ti</h2>
            <ul className="space-y-3 text-lg text-black/70">
              {NEEDS.map((n) => (
                <li key={n} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-black" />
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="mx-auto max-w-4xl px-6 pt-16 pb-32 lg:px-10">
          <Reveal className="mb-10">
            <h2 className="text-4xl font-extrabold tracking-tight text-black">Preguntas habituales</h2>
          </Reveal>
          <dl className="space-y-8">
            {FAQS.map((f) => (
              <div key={f.q} className="border-t border-black/10 pt-6">
                <dt className="text-lg font-bold text-black">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-black/60">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </MotionProvider>
  );
}
