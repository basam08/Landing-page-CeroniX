"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { CashRegister, Terminal } from "./HardwareScene";
import Reveal from "./Reveal";
import SectionFade from "./SectionFade";

// Momento (ms) en el que empieza cada paso tras pulsar «Cobrar».
const TIMELINE = [
  [2, 900],
  [3, 2200],
  [4, 2800],
  [5, 3700],
] as const;

const STATUS = [
  "Pulsa «Cobrar» y mira lo que pasa.",
  "El cliente acerca su tarjeta.",
  "Cobrando…",
  "Pago aprobado.",
  "El sistema avisa a la caja.",
  "La caja se abre y sale el ticket.",
];

const RESULTS = [
  { from: 3, label: "Cobro aprobado" },
  { from: 4, label: "Agenda al día" },
  { from: 5, label: "Caja al día" },
];

function Wire({ active }: { active: boolean }) {
  return (
    <div className="flex items-center justify-center lg:w-52" aria-hidden="true">
      <div className="relative flex h-44 w-full items-center justify-center lg:h-auto">
        {/* El cable: vertical en móvil, horizontal en ordenador */}
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/20 lg:left-0 lg:top-1/2 lg:h-px lg:w-full lg:translate-x-0" />
        {active && (
          <>
            <motion.span
              className="absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_18px_6px_rgba(255,255,255,0.6)] lg:hidden"
              initial={{ top: "0%", opacity: 0 }}
              animate={{ top: "100%", opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            />
            <motion.span
              className="absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-white shadow-[0_0_18px_6px_rgba(255,255,255,0.6)] lg:block"
              initial={{ left: "0%", opacity: 0 }}
              animate={{ left: "100%", opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            />
          </>
        )}
        <motion.span
          className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/30 bg-black text-xs font-extrabold tracking-widest text-white"
          animate={
            active
              ? { scale: [1, 1.18, 1], boxShadow: "0 0 50px rgba(255,255,255,0.45)" }
              : { scale: 1, boxShadow: "0 0 0px rgba(255,255,255,0)" }
          }
          transition={{ duration: 0.6, delay: active ? 0.3 : 0 }}
        >
          CERONIX
        </motion.span>
      </div>
    </div>
  );
}

export default function Hardware() {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const timers = useRef<number[]>([]);
  const busy = step > 0 && step < 5;

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  function charge() {
    timers.current.forEach(window.clearTimeout);
    if (reduced) {
      setStep(5);
      return;
    }
    setStep(1);
    timers.current = TIMELINE.map(([next, ms]) => window.setTimeout(() => setStep(next), ms));
  }

  return (
    <section id="hardware" className="relative overflow-hidden bg-black pt-44 pb-48 md:pt-60 md:pb-64">
      <SectionFade from="white" short />
      <div className="absolute inset-x-0 bottom-0 h-32 rotate-180 md:h-44">
        <SectionFade from="white" short />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-wide text-white/50">
            HARDWARE
            {/* TODO: Basam debe confirmar si ya se puede instalar; si es así, quitar la etiqueta. */}
            <span className="ml-3 rounded-full border border-white/30 px-3 py-1 text-xs text-white/70">
              PRÓXIMAMENTE
            </span>
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance text-white">
            Tu caja y tu datáfono, en un solo sistema.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/65">
            El pago con tarjeta y la caja se conectan con tu web y tu agenda, para no apuntar nada dos veces.
          </p>
        </Reveal>

        <Reveal className="mt-14" delay={0.15}>
          <div className="grid items-center lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="mx-auto w-full max-w-sm">
              <Terminal step={step} />
            </div>
            <Wire active={step >= 4} />
            <div className="mx-auto -mt-24 w-full max-w-sm lg:mt-0">
              <CashRegister step={step} />
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col items-center gap-5 text-center">
          <button
            type="button"
            onClick={charge}
            disabled={busy}
            className="relative inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-base font-bold text-black transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          >
            {step === 0 && !reduced && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-white"
                animate={{ scale: [1, 1.35], opacity: [0.8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            )}
            {step === 5 ? "Repetir el cobro" : "Cobrar 12,50 €"}
          </button>

          <p aria-live="polite" className="text-sm font-medium text-white/80">
            {STATUS[step]}
          </p>

          <ul className="flex flex-wrap justify-center gap-2">
            {RESULTS.map((r) => (
              <li
                key={r.label}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-500 ${
                  step >= r.from ? "border-white bg-white text-black" : "border-white/20 text-white/40"
                }`}
              >
                {r.label}
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-white/35">Simulación con un importe de ejemplo.</p>
        </div>
      </div>
    </section>
  );
}
