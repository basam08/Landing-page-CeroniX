"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Reveal from "./Reveal";
import SectionFade from "./SectionFade";

const PARTS = [
  { id: "categoria", title: "Categoría y servicios", text: "Para que Google sepa qué haces." },
  { id: "horario", title: "Horario al día", text: "También festivos y vacaciones." },
  { id: "fotos", title: "Fotos reales", text: "Tu local, tu equipo y tus trabajos." },
  { id: "reserva", title: "Botón para reservar", text: "Del mapa a la cita, sin llamar." },
  { id: "resenas", title: "Reseñas con respuesta", text: "Se piden a todos, sin regalos a cambio." },
] as const;

type PartId = (typeof PARTS)[number]["id"];

// Los tres factores que publica Google: https://support.google.com/business/answer/7091
const FACTORS = [
  { title: "Relevancia", text: "Que tu ficha encaje con lo que buscan. Lo trabajamos con datos completos y claros." },
  { title: "Distancia", text: "Lo cerca que estás de quien busca. No se puede cambiar, y no usamos direcciones falsas." },
  { title: "Popularidad", text: "Lo conocido que es tu negocio: reseñas y enlaces. Se gana poco a poco y de verdad." },
];

const OTHERS = [
  { x: 78, y: 74 },
  { x: 330, y: 132 },
  { x: 350, y: 196 },
  { x: 62, y: 214 },
];

function Mapa({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 400 260" className="block w-full" role="img" aria-label="Mapa de ejemplo con tu negocio señalado">
      <rect width="400" height="260" className="fill-neutral-200" />
      <g className="stroke-white" strokeLinecap="round" fill="none">
        <path d="M-10 112 L410 84" strokeWidth="16" />
        <path d="M132 -10 L168 270" strokeWidth="13" />
        <path d="M278 -10 L262 270" strokeWidth="13" />
        <path d="M-10 190 L410 168" strokeWidth="9" />
        <path d="M-10 38 L410 24" strokeWidth="7" />
        <path d="M44 -10 L70 270" strokeWidth="7" />
        <path d="M372 -10 L346 270" strokeWidth="7" />
        <path d="M-10 246 L410 232" strokeWidth="7" />
      </g>
      <path d="M184 122 L258 117 L255 166 L190 170 Z" className="fill-neutral-300" />
      {OTHERS.map((o) => (
        <circle key={`${o.x}-${o.y}`} cx={o.x} cy={o.y} r="7" className="fill-neutral-400 stroke-white" strokeWidth="2" />
      ))}
      {/* Quien busca */}
      <motion.circle
        cx="152"
        cy="178"
        r="8"
        className="fill-black/20"
        animate={reduced ? undefined : { r: [8, 24], opacity: [0.7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
      />
      <circle cx="152" cy="178" r="7" className="fill-white stroke-black" strokeWidth="4" />
      {/* Camino hasta el local */}
      <motion.path
        d="M152 178 L146 104 L216 98"
        fill="none"
        className="stroke-black"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }}
      />
      {/* Tu negocio */}
      <motion.g
        initial={reduced ? false : { y: -60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 }}
      >
        <path d="M216 98 C196 72 190 62 190 50 A26 26 0 1 1 242 50 C242 62 236 72 216 98 Z" className="fill-black" />
        <circle cx="216" cy="50" r="10" className="fill-white" />
      </motion.g>
      <text x="162" y="206" className="fill-black/70 text-[11px] font-semibold">
        Quien te busca
      </text>
      <text x="250" y="55" className="fill-black text-[13px] font-bold">
        Tu negocio
      </text>
    </svg>
  );
}

export default function GoogleMaps() {
  const reduced = usePrefersReducedMotion();
  const [on, setOn] = useState<PartId[]>(["categoria", "horario"]);
  const has = (id: PartId) => on.includes(id);
  const toggle = (id: PartId) => setOn((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  const row = {
    initial: reduced ? (false as const) : { opacity: 0, height: 0 },
    animate: { opacity: 1, height: "auto" },
    exit: { opacity: 0, height: 0 },
    transition: { duration: reduced ? 0 : 0.28 },
    className: "overflow-hidden",
  };

  return (
    <section id="google-maps" className="relative overflow-hidden bg-white pt-44 pb-24 md:pt-60 md:pb-32">
      <SectionFade from="black" short />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-black/55">GOOGLE MAPS</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black md:text-5xl">
            Están a dos calles. Que den contigo.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-black/60">
            Mucha gente verá tu ficha de Google antes que tu web. La dejamos completa y la mantenemos al día. Pruébalo:
            activa cada parte y mira cómo cambia.
          </p>
        </Reveal>

        <div className="grid items-start gap-6 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal from="left" className="space-y-2 sm:space-y-3">
            {PARTS.map((p) => (
              <label
                key={p.id}
                className="relative flex cursor-pointer items-center justify-between gap-5 rounded-2xl border border-black/15 px-5 py-3 sm:py-4 lg:py-6 transition-colors hover:border-black has-checked:border-black"
              >
                <span>
                  <span className="block font-bold text-black">{p.title}</span>
                  <span className="hidden text-sm text-black/60 sm:block">{p.text}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={has(p.id)}
                  onChange={() => toggle(p.id)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="relative h-7 w-12 shrink-0 rounded-full bg-black/20 transition-colors after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-black peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-black peer-focus-visible:ring-offset-2"
                />
              </label>
            ))}
          </Reveal>

          <Reveal from="right" className="mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] border border-black/10 shadow-2xl shadow-black/15">
              <Mapa reduced={reduced} />
              <div className="bg-white p-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xl font-bold text-black">Tu negocio</p>
                  <p className="shrink-0 pt-1 text-sm tabular-nums text-black/60" aria-live="polite">
                    Ficha {on.length} de {PARTS.length}
                  </p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/10" aria-hidden="true">
                  <motion.div
                    className="h-full origin-left rounded-full bg-black"
                    initial={false}
                    animate={{ scaleX: on.length / PARTS.length }}
                    transition={{ duration: reduced ? 0 : 0.4 }}
                  />
                </div>

                <div className="mt-4 text-sm text-black/70">
                  <AnimatePresence initial={false}>
                    {on.length === 0 && (
                      <motion.p key="vacia" {...row}>
                        Ficha vacía: quien la vea no sabrá si abres ni qué haces.
                      </motion.p>
                    )}
                    {has("categoria") && (
                      <motion.p key="categoria" {...row}>
                        Peluquería · Corte, color y mechas
                      </motion.p>
                    )}
                    {has("horario") && (
                      <motion.p key="horario" {...row}>
                        <span className="block pt-1">
                          <strong className="text-black">Abierto</strong> · Cierra a las 20:00
                        </span>
                      </motion.p>
                    )}
                    {has("fotos") && (
                      <motion.div key="fotos" {...row}>
                        <div className="grid grid-cols-3 gap-2 pt-4">
                          {["Local", "Equipo", "Trabajos"].map((f) => (
                            <span
                              key={f}
                              className="flex h-16 items-end rounded-xl bg-neutral-200 p-2 text-[11px] font-semibold text-black/70"
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                    {has("reserva") && (
                      <motion.div key="reserva" {...row}>
                        <p className="mt-4 rounded-full bg-black py-3 text-center font-bold text-white">Reservar cita</p>
                      </motion.div>
                    )}
                    {has("resenas") && (
                      <motion.div key="resenas" {...row}>
                        <div className="mt-4 rounded-2xl bg-neutral-100 p-4">
                          <p>«Me explicaron todo antes de empezar.»</p>
                          <p className="mt-2 border-l-2 border-black pl-3 text-black">
                            Respuesta del negocio: gracias por contarlo. Aquí nos tienes.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-black/55">
              Simulación con negocio y reseña de ejemplo. Muestra lo completa que está la ficha, no un puesto en Google.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 border-t border-black/15 pt-10">
          <h3 className="text-2xl font-bold text-black">Cómo decide Google a quién enseña</h3>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {FACTORS.map((f) => (
              <div key={f.title}>
                <dt className="text-lg font-bold text-black">{f.title}</dt>
                <dd className="mt-2 leading-relaxed text-black/60">{f.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm leading-relaxed text-black/60">
            No se puede pagar a Google para subir en estos resultados.{" "}
            <a
              href="https://support.google.com/business/answer/7091?hl=es"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-black underline underline-offset-4"
            >
              Lo explica el propio Google
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
