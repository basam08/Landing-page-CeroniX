"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Reveal from "./Reveal";
import SectionFade from "./SectionFade";

// Negocios, búsquedas y respuestas inventados para la simulación.
function Skeleton() {
  return (
    <div className="space-y-2 rounded-2xl border border-black/10 p-4" aria-hidden="true">
      <div className="h-2.5 w-1/3 rounded-full bg-black/10" />
      <div className="h-3 w-3/4 rounded-full bg-black/15" />
      <div className="h-2.5 w-full rounded-full bg-black/10" />
    </div>
  );
}

function Google() {
  return (
    <div className="space-y-3">
      <p className="flex items-center gap-3 rounded-full border border-black/20 px-5 py-3 text-sm text-black">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.5" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        mechas en mi barrio
      </p>
      <Skeleton />
      <div className="rounded-2xl border-2 border-black p-4">
        <p className="text-xs text-black/55">tunegocio.es › mechas</p>
        <p className="mt-1 font-bold text-black">Mechas y color | Tu negocio</p>
        <p className="mt-1 text-sm leading-snug text-black/65">
          Qué incluye, cuánto se tarda y fotos de trabajos. Reserva tu hora en la web.
        </p>
      </div>
      <Skeleton />
    </div>
  );
}

function Asistente() {
  return (
    <div className="space-y-4">
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-black px-4 py-3 text-sm text-white">
        Busco una peluquería que abra el sábado y deje reservar por internet
      </p>
      <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-neutral-100 px-4 py-4 text-sm leading-relaxed text-black/75">
        <p>
          Una opción es <strong className="text-black">Tu negocio</strong>. Según su web, abre los sábados y puedes
          reservar sin llamar.
        </p>
        <p className="mt-4 text-xs font-semibold text-black/55">De dónde sale la respuesta</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {["Tu web", "Tu ficha de Google", "Una guía local"].map((s) => (
            <span key={s} className="rounded-full border border-black/20 bg-white px-3 py-1 text-xs text-black">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tienda() {
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-black text-2xl font-extrabold text-white">
          T
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-black">Tu app: reservas</p>
          <p className="text-sm text-black/60">Pide cita en tu salón</p>
        </div>
        <span className="rounded-full bg-black px-4 py-1.5 text-xs font-bold text-white">Obtener</span>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {["Elige hora", "Confirma", "Listo"].map((t, i) => (
          <div key={t} className="flex aspect-[9/16] flex-col rounded-2xl bg-neutral-100 p-3">
            <p className="text-xs font-bold text-black">{t}</p>
            <div className="mt-auto space-y-1.5" aria-hidden="true">
              {[0, 1, 2].map((n) => (
                <div key={n} className={`h-4 rounded-md ${n === i ? "bg-black" : "bg-black/10"}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type Tab = {
  id: string;
  tag: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  measure: string;
  mock: ReactNode;
};

const TABS: Tab[] = [
  {
    id: "seo",
    tag: "SEO",
    label: "Google",
    title: "Cuando alguien busca lo que haces",
    text: "Cada servicio importante tiene su propia página, con información útil de verdad.",
    points: [
      "Páginas por servicio y zona, sin relleno",
      "Web rápida y cómoda en el móvil",
      "Datos del negocio que Google pueda leer bien",
    ],
    measure: "Búsquedas, clics y reservas que llegan desde Google.",
    mock: <Google />,
  },
  {
    id: "geo",
    tag: "GEO",
    label: "ChatGPT y otras IA",
    title: "Cuando alguien le pregunta a una IA",
    text: "Las IA leen tu web y lo que otros cuentan de ti. Si los datos no cuadran, es más difícil que te mencionen bien.",
    points: [
      "Respuestas claras a lo que preguntan tus clientes",
      "Los mismos datos en tu web, tu ficha y tus redes",
      "Menciones reales en otras webs, nunca inventadas",
    ],
    measure: "Cada mes hacemos las mismas preguntas a varias IA y apuntamos si apareces.",
    mock: <Asistente />,
  },
  {
    id: "aso",
    tag: "ASO",
    label: "App Store y Google Play",
    title: "Cuando alguien busca una app",
    text: "Solo hace falta si tu negocio tiene app. Estamos empezando a trabajarlo con las nuestras.",
    points: [
      "Nombre y subtítulo que dicen para qué sirve",
      "Capturas que se entienden en un vistazo",
      "Palabras clave elegidas para cada tienda",
    ],
    measure: "Visitas a la ficha y descargas.",
    mock: <Tienda />,
  },
];

export default function Visibilidad() {
  const reduced = usePrefersReducedMotion();
  const [id, setId] = useState(TABS[0].id);
  const tab = TABS.find((t) => t.id === id) ?? TABS[0];

  return (
    <section id="visibilidad" className="relative overflow-hidden bg-black pt-44 pb-24 md:pt-60 md:pb-32">
      <SectionFade from="white" short />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-white/60">SEO, GEO Y ASO</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-balance text-white md:text-5xl">
            Si no te encuentran, no te eligen.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/65">
            Hoy la gente busca en Google, pregunta a una IA o mira en una tienda de apps. Preparamos tu negocio para los
            tres sitios.
          </p>
        </Reveal>

        <div className="mb-10 grid gap-3 sm:grid-cols-3" role="group" aria-label="Elige dónde te buscan">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === id}
              onClick={() => setId(t.id)}
              className={`rounded-2xl border px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                t.id === id ? "border-white bg-white text-black" : "border-white/25 text-white hover:border-white"
              }`}
            >
              <span className="block text-2xl font-extrabold">{t.tag}</span>
              <span className={`text-sm ${t.id === id ? "text-black/65" : "text-white/65"}`}>{t.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab.id}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
            className="grid items-center gap-12 lg:min-h-[30rem] lg:grid-cols-2 lg:gap-16"
          >
            <div>
              <h3 className="text-2xl font-bold text-balance text-white md:text-3xl">{tab.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/65">{tab.text}</p>
              <ul className="mt-8 space-y-4">
                {tab.points.map((p) => (
                  <li key={p} className="flex gap-3 text-white">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-white/20 pt-5 text-sm leading-relaxed text-white/65">
                <strong className="text-white">Qué medimos:</strong> {tab.measure}
              </p>
            </div>
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-[2rem] bg-white p-5 sm:p-7">{tab.mock}</div>
              <p className="mt-4 text-center text-xs text-white/60">Simulación con un negocio de ejemplo.</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-14 max-w-3xl leading-relaxed text-white/65">
          <strong className="text-white">Lo que no te vamos a decir:</strong> que saldrás el primero. Ni Google, ni las
          IA, ni las tiendas de apps garantizan un puesto. Lleva tiempo, y te enseñamos los datos tal como salgan.
        </p>
      </div>
    </section>
  );
}
