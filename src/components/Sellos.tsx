"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Reveal from "./Reveal";

const TOTAL = 10;
const START = 7;

// Negocios y mensajes inventados para la simulación.
const SHOPS = [
  { id: "pelu", label: "Peluquería", name: "Tu peluquería", prize: "Corte gratis", news: "Esta semana abrimos también el lunes. ¿Te guardamos hueco?" },
  { id: "cafe", label: "Cafetería", name: "Tu cafetería", prize: "Café gratis", news: "Nueva tarta de zanahoria. Pásate a probarla." },
  { id: "kebab", label: "Kebab", name: "Tu kebab", prize: "Kebab gratis", news: "Hoy el menú viene rebajado hasta las 17:00." },
] as const;

const BURST = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  return { x: Math.cos(angle) * 200, y: Math.sin(angle) * 150 };
});

const STEPS = [
  { title: "Se apunta en un momento", text: "El cliente escanea el QR o acerca el móvil a la placa NFC del local." },
  { title: "Suma un sello en cada visita", text: "Lleva la tarjeta en el móvil: no se pierde ni se olvida en casa." },
  { title: "Completa la tarjeta y gana", text: "Tú eliges el premio: un corte, un café, un kebab…" },
  { title: "Le cuentas tus novedades", text: "Rebajas, productos nuevos o huecos libres, solo a quien ha dicho que sí." },
];

function Stamp({ filled, last, reduced }: { filled: boolean; last: boolean; reduced: boolean }) {
  return (
    <div
      className={`relative flex aspect-square items-center justify-center rounded-full border ${
        filled ? "border-white" : "border-dashed border-white/30"
      }`}
    >
      {!filled && last && <span className="text-[9px] font-bold text-white/50">PREMIO</span>}
      <AnimatePresence>
        {filled && (
          <motion.span
            initial={reduced ? false : { scale: 2.4, opacity: 0, rotate: -25 }}
            animate={{ scale: 1, opacity: 1, rotate: -8 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="absolute inset-0 flex items-center justify-center rounded-full bg-white text-black"
          >
            <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Sellos() {
  const reduced = usePrefersReducedMotion();
  const [shopId, setShopId] = useState<(typeof SHOPS)[number]["id"]>("pelu");
  const [stamps, setStamps] = useState(START);
  const [news, setNews] = useState(false);
  const shop = SHOPS.find((s) => s.id === shopId) ?? SHOPS[0];
  const done = stamps === TOTAL;
  const left = TOTAL - stamps;

  return (
    <section id="tarjeta-de-sellos" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-14 max-w-3xl">
          <p className="mb-3 flex flex-wrap items-center gap-3 text-sm font-semibold tracking-wide text-black/50">
            TARJETA DE SELLOS DIGITAL
            {/* TODO: quitar la etiqueta cuando el módulo esté construido y probado con un local real. */}
            <span className="rounded-full border border-black/25 px-3 py-1 text-xs text-black/60">
              PRÓXIMAMENTE
            </span>
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black md:text-5xl">
            Que vuelvan. Y que tengan un motivo.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-black/60">
            La tarjeta de sellos de toda la vida, pero en el móvil de tu cliente y conectada con tu sistema.
          </p>
        </Reveal>

        <div className="grid items-center gap-14 lg:grid-cols-2">
          <ol className="space-y-7">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <Reveal from="left" delay={i * 0.1} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-black">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-black/60">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal from="right" className="mx-auto w-full max-w-md">
            <div className="mb-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Elige un negocio de ejemplo">
              {SHOPS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={s.id === shopId}
                  onClick={() => {
                    setShopId(s.id);
                    setStamps(START);
                  }}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    s.id === shopId ? "border-black bg-black text-white" : "border-black/20 text-black/60 hover:border-black"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="relative rounded-[2.5rem] border border-black/10 bg-neutral-100 p-4 pt-24 shadow-2xl shadow-black/15 sm:p-6 sm:pt-24">
              {/* Aviso: solo sale si el cliente lo ha aceptado */}
              <div className="absolute inset-x-4 top-4 h-[68px] sm:inset-x-6" aria-live="polite">
                <AnimatePresence mode="wait">
                  {news ? (
                    <motion.div
                      key={shop.id}
                      initial={reduced ? false : { y: -40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 24 }}
                      className="rounded-2xl bg-white p-3 shadow-lg shadow-black/10"
                    >
                      <p className="flex justify-between text-xs font-bold text-black">
                        {shop.name}
                        <span className="font-normal text-black/50">ahora</span>
                      </p>
                      <p className="mt-0.5 text-[13px] leading-snug text-black/70">{shop.news}</p>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="off"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex h-full items-center justify-center text-center text-xs text-black/55"
                    >
                      Sin permiso, no hay avisos.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <motion.div
                animate={done && !reduced ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-3xl bg-black p-6 text-white"
              >
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-lg font-bold">{shop.name}</p>
                  <p className="text-sm tabular-nums text-white/60">
                    {stamps}/{TOTAL}
                  </p>
                </div>
                <div className="grid grid-cols-5 gap-2.5" aria-hidden="true">
                  {Array.from({ length: TOTAL }, (_, i) => (
                    <Stamp key={`${shop.id}-${i}`} filled={i < stamps} last={i === TOTAL - 1} reduced={reduced} />
                  ))}
                </div>
                <p className="mt-5 text-sm font-semibold" aria-live="polite">
                  {done
                    ? `¡Tarjeta completa! ${shop.prize}.`
                    : `${left === 1 ? "Te falta 1 sello" : `Te faltan ${left} sellos`}: ${shop.prize.toLowerCase()}`}
                </p>
                {done && !reduced && (
                  <span className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
                    {BURST.map((b, i) => (
                      <motion.span
                        key={i}
                        className={`absolute h-2.5 w-2.5 rounded-full border border-black ${i % 2 ? "bg-white" : "bg-black"}`}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                        animate={{ x: b.x, y: b.y, opacity: 0, scale: 0.4 }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                      />
                    ))}
                  </span>
                )}
              </motion.div>

              <button
                type="button"
                onClick={() => setStamps(done ? 0 : stamps + 1)}
                className="mt-4 w-full rounded-full bg-black px-6 py-4 text-base font-bold text-white transition-transform hover:scale-[1.02]"
              >
                {done ? "Canjear y empezar otra" : "Sumar una visita"}
              </button>

              <label className="relative mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black">
                Quiero recibir novedades y rebajas
                <input
                  type="checkbox"
                  role="switch"
                  checked={news}
                  onChange={(e) => setNews(e.target.checked)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="relative h-7 w-12 shrink-0 rounded-full bg-black/20 transition-colors after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-black peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-black peer-focus-visible:ring-offset-2"
                />
              </label>
            </div>
            <p className="mt-4 text-center text-[11px] text-black/55">
              Simulación con negocios y mensajes de ejemplo. No se guarda ningún dato.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
