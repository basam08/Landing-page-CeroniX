import type { Metadata } from "next";
import Link from "next/link";
import Comprar from "@/components/Comprar";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import RobotEmpleoDemo from "@/components/RobotEmpleoDemo";
import RobotGrafico from "@/components/RobotGrafico";
import RobotResenasDemo from "@/components/RobotResenasDemo";
import { GUIA_EMPLEO, GUIA_RESENAS, PAGO_EMPLEO, PAGO_RESENAS, PRECIO_EMPLEO, PRECIO_RESENAS } from "@/lib/pagos";

const TITLE = "Robots de Ceronix: asistente de empleo y de reseñas";
const DESCRIPTION =
  "Un asistente que ordena ofertas de empleo y prepara tu carta, y otro que pide reseñas de Google a tus clientes respetando sus normas. Prueba el ejemplo.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/robots" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/robots", type: "website", locale: "es_ES", siteName: "Ceronix", images: ["/logo-ceronix.png"] },
};

const EMPLEO = [
  ["Puntúa y explica", "Cada oferta lleva una nota de 0 a 100 y el porqué de cada punto."],
  ["Avisa de estafas", "Señala las que piden dinero, tu cuenta o tu DNI antes de contratarte."],
  ["No se inventa nada", "La carta y el CV solo usan lo que tú has escrito en tu perfil."],
];
const RESENAS = [
  ["Solo con permiso", "Escribe a quien te lo ha dado. Si alguien pide la baja, no vuelve a recibir nada."],
  ["En su momento", "Unas horas después de la visita, dentro de tu horario y con un tope al día."],
  ["Con cuidado", "Te avisa si una reseña habla de salud, de denuncias, nombra a alguien de tu equipo o lleva datos personales."],
];
const FAQS = [
  ["¿El asistente se apunta solo a las ofertas?", "No. Las normas de LinkedIn no permiten bots, e InfoJobs puede bloquear cuentas que se apuntan en masa. Te lo deja preparado y la envías tú."],
  ["¿Me garantiza encontrar trabajo o tener más reseñas?", "No. Te ahorra pasos. Lo que decidan las empresas o tus clientes no depende de nosotros."],
  ["¿Dónde se guardan los datos?", "En tu ordenador. Puedes descargarlos, pasarlos a otro ordenador o borrarlos cuando quieras."],
  ["¿Se conecta con LinkedIn o InfoJobs?", "Con LinkedIn no: copias la oferta y la pegas. Con InfoJobs y Adzuna puedes activar la búsqueda con tus propias claves. La guía explica cómo."],
  ["¿Qué necesito para usarlos?", "Un ordenador con Windows 10 u 11 de 64 bits. Para las reseñas, además, la ficha de tu negocio en Google y WhatsApp."],
];

function Puntos({ xs }: { xs: string[][] }) {
  return (
    <dl className="mt-10 grid gap-8 md:grid-cols-3">
      {xs.map(([t, d]) => (
        <div key={t} className="border-t border-black/15 pt-5">
          <dt className="text-lg font-bold text-black">{t}</dt>
          <dd className="mt-2 leading-relaxed text-black/60">{d}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function RobotsPage() {
  return (
    <MotionProvider>
      <Nav />
      <main className="bg-white">
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-32 pb-12 md:pt-36 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <h1 className="text-5xl font-extrabold tracking-tight text-balance text-black md:text-6xl">Robots que preparan el trabajo. Tú decides.</h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-black/60">
              Uno te ayuda a buscar empleo. El otro, a que tus clientes cuenten su opinión en Google. Aquí tienes un ejemplo de cada uno y una guía gratuita.
            </p>
          </Reveal>
          <RobotGrafico quien="los-dos" className="h-80 overflow-hidden rounded-3xl bg-neutral-100 sm:h-[28rem] lg:h-[34rem]" />
        </section>

        <section id="empleo" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black">Asistente de empleo</h2>
              <p className="mt-5 text-lg leading-relaxed text-black/60">Pega las ofertas que veas. Él las ordena según lo que sabes hacer. Cambia lo que sabe Lucía y mira cómo se mueven.</p>
              <p className="mt-6 text-2xl font-extrabold tracking-tight text-black">{PRECIO_EMPLEO.precio}</p>
              <p className="mt-1 text-black/60">{PRECIO_EMPLEO.detalle}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <RobotEmpleoDemo />
            </Reveal>
          </div>
          <Puntos xs={EMPLEO} />
          <Comprar pago={PAGO_EMPLEO} {...PRECIO_EMPLEO} boton="Comprar el asistente de empleo" guia={GUIA_EMPLEO} />
        </section>

        <section id="resenas" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 lg:px-10">
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black">Asistente de reseñas de Google</h2>
            <p className="mt-5 text-lg leading-relaxed text-black/60">Pide su opinión a todos tus clientes por WhatsApp: pulsas un botón, el mensaje sale escrito y tú lo envías. Te propone una respuesta para cada reseña. Revisa que tu mensaje cumpla las normas de Google y trae tres ya revisados.</p>
            <p className="mt-6 text-2xl font-extrabold tracking-tight text-black">{PRECIO_RESENAS.precio}</p>
            <p className="mt-1 text-black/60">{PRECIO_RESENAS.detalle}</p>
          </Reveal>
          <Reveal>
            <RobotResenasDemo />
          </Reveal>
          <Puntos xs={RESENAS} />
          <Comprar pago={PAGO_RESENAS} {...PRECIO_RESENAS} boton="Contratar el asistente de reseñas" guia={GUIA_RESENAS} />
        </section>

        <section className="mx-auto max-w-4xl px-6 pt-16 pb-32 lg:px-10">
          <h2 className="mb-10 text-4xl font-extrabold tracking-tight text-black">Preguntas habituales</h2>
          <dl className="space-y-8">
            {FAQS.map(([q, a]) => (
              <div key={q} className="border-t border-black/10 pt-6">
                <dt className="text-lg font-bold text-black">{q}</dt>
                <dd className="mt-2 leading-relaxed text-black/60">{a}</dd>
              </div>
            ))}
          </dl>
          <Link href="/#contacto" className="mt-12 inline-block rounded-full bg-black px-8 py-4 font-bold text-white transition-colors hover:bg-black/80">
            Tengo una duda
          </Link>
        </section>
      </main>
      <Footer />
    </MotionProvider>
  );
}
