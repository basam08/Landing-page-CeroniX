"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import LocalEscena from "./LocalEscena";
import Reveal from "./Reveal";

const STEP_MS = 5000;
const STAMPS_MS = 8500; // sello, permiso, móvil y notificación

// x e y: posición del número sobre la escena, en % (ver LocalEscena.tsx).
const STOPS = [
  { x: 7, y: 33, service: "SEO, GEO y Google Maps", title: "Te encuentra", text: "Busca en Google, mira el mapa o pregunta a una IA. Tus datos están completos y son los mismos en todas partes." },
  { x: 28.5, y: 47, cam: 24, service: "Web con reservas y QR", title: "Reserva sin llamar", text: "Entra en tu web o escanea el código del cristal, aunque el local esté cerrado." },
  { x: 42.5, y: 57, cam: 27.5, service: "WhatsApp y llamadas con IA", title: "Le contestan al momento", text: "Quiere cambiar la hora. El asistente responde por WhatsApp o por teléfono, y tú no sueltas las tijeras." },
  { x: 49, y: 51, service: "Agenda conectada", title: "Llega y ya le esperas", text: "La cita estaba en tu calendario, sin apuntarla a mano. Da igual si vino por la web, por WhatsApp o por teléfono." },
  { x: 71.2, y: 52, service: "Redes con IA", title: "Tu trabajo se convierte en vídeo", text: "Con su permiso, grabas con el móvil. Ceronix edita el vídeo, y tú lo revisas y lo publicas." },
  { x: 82.8, y: 51, service: "Caja y datáfono", soon: true, title: "Paga y queda apuntado", text: "El cobro, la caja y la agenda se ponen al día a la vez." },
  { x: 89.5, y: 60, service: "Sellos y avisos", soon: true, title: "Se lleva un motivo para volver", text: "Suma un sello y acepta los avisos. Otro día coge el móvil y ahí está tu novedad. Sin su permiso, no se envía nada." },
  { x: 56, y: 6, cam: 50, service: "Seguimiento automático", title: "Y tú, a lo tuyo", text: "Las tareas repetidas se hacen solas, con tu correo y las herramientas que ya usas. Todo conectado en un solo sistema." },
];

const OTHERS = [
  { title: "Aplicaciones", text: "Para móvil o web. Mentemprende, nuestra propia app, ya está disponible." },
  { title: "Webs y ventas online", text: "Para presentar lo que haces o vender desde tu página." },
  { title: "Chatbots", text: "Responden dudas en tu web y te pasan a quien necesita hablar contigo." },
  { title: "Bots de llamada con IA", text: "Atienden el teléfono y recogen lo que pide cada persona." },
  { title: "Automatización para empresas", text: "Filtro de contactos, presupuestos, seguimiento y tareas repetidas." },
  { title: "Vídeo y redes con IA", text: "Cortes, subtítulos y calendario de contenidos. Es un extra para quien ya trabaja con nosotros." },
];

export default function LocalCompleto() {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const started = useRef(false);
  const stop = STOPS[step];
  const last = step === STOPS.length - 1;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === STOPS.length - 1) setPlaying(false);
    }, step === 6 ? STAMPS_MS : STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, step]);

  // Arranca solo la primera vez que se ve (con botón de pausa); no si se pide menos movimiento.
  function autoStart() {
    if (started.current || reduced) return;
    started.current = true;
    setPlaying(true);
  }

  function go(i: number) {
    started.current = true;
    setPlaying(false);
    setStep(i);
  }

  function play() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (last) setStep(0);
    setPlaying(true);
  }

  return (
    <section id="local-completo" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-black/55">EL SISTEMA COMPLETO</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black md:text-5xl">
            Así se ve todo junto, dentro de un local.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-black/60">
            Sigue a un cliente desde que te busca hasta que se va. En cada punto se enciende la parte de Ceronix que está
            trabajando.
          </p>
        </Reveal>

        <Reveal>
          <motion.div
            onViewportEnter={autoStart}
            viewport={{ once: true, amount: 0.5 }}
            className="overflow-hidden rounded-[2rem] bg-black"
          >
            {/* En pantallas pequeñas la escena es más ancha que la caja y la «cámara» sigue el paso activo */}
            <div className="@container overflow-hidden">
              <div
                style={{ "--cx": (stop.cam ?? stop.x) / 100 } as CSSProperties}
                className="relative transition-transform duration-1000 ease-in-out motion-reduce:duration-0 max-lg:w-[760px] max-lg:transform-[translateX(clamp(min(0px,100cqw-760px),50cqw-var(--cx)*760px,0px))] max-lg:min-w-full"
              >
                <LocalEscena step={step} reduced={reduced} />
                {STOPS.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`${i + 1}. ${s.service}`}
                    aria-pressed={i === step}
                    onClick={() => go(i)}
                    style={{ left: `${s.x}%`, top: `${s.y}%` }}
                    className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {i === step && !reduced && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-1 rounded-full border-2 border-white"
                        animate={{ scale: [1, 1.9], opacity: [0.9, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                      />
                    )}
                    <span
                      className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                        i === step ? "border-black bg-white text-black" : "border-white/70 bg-black text-white"
                      }`}
                    >
                      {i + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 border-t border-white/20 p-6 text-white md:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div className="flex min-h-[19rem] flex-col sm:min-h-[15rem]">
                <div aria-live={playing ? "off" : "polite"}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={reduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                      transition={{ duration: reduced ? 0 : 0.25 }}
                    >
                      <p className="flex flex-wrap items-center gap-3 text-sm font-semibold text-white/70">
                        {stop.service}
                        {stop.soon && (
                          <span className="rounded-full border border-white/40 px-3 py-0.5 text-xs">Próximamente</span>
                        )}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-balance md:text-3xl">{stop.title}</h3>
                      <p className="mt-3 max-w-lg text-lg leading-relaxed text-white/70">{stop.text}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-7">
                  <button
                    type="button"
                    onClick={play}
                    className="rounded-full bg-white px-6 py-3.5 sm:px-7 text-sm font-bold text-black transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {playing ? "Pausar" : last ? "Ver otra vez" : step === 0 ? "Ver el recorrido" : "Seguir"}
                  </button>
                  {!last && (
                    <button
                      type="button"
                      onClick={() => go(step + 1)}
                      className="rounded-full border border-white/40 px-5 py-3.5 sm:px-7 text-sm font-bold text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Siguiente
                    </button>
                  )}
                </div>
              </div>

              <ol className="grid content-start gap-x-6 sm:grid-cols-2">
                {STOPS.map((s, i) => (
                  <li key={s.service} className="border-b border-white/15">
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={i === step ? "step" : undefined}
                      className={`flex w-full items-baseline gap-3 py-3 text-left text-sm transition-colors hover:text-white ${
                        i === step ? "font-bold text-white" : "text-white/60"
                      }`}
                    >
                      <span className="w-4 shrink-0 tabular-nums">{i + 1}</span>
                      {s.service}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
          <p className="mt-4 text-center text-xs text-black/55">
            Simulación con una peluquería de ejemplo. Cada negocio elige las partes que necesita.
          </p>
        </Reveal>

        <Reveal className="mt-24">
          <h3 className="max-w-2xl text-3xl font-extrabold tracking-tight text-balance text-black md:text-4xl">
            ¿No tienes un local? También hacemos esto.
          </h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-black/60">
            Ceronix trabaja además con empresas, profesionales y proyectos digitales. Puedes pedir solo una cosa.
          </p>
          <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {OTHERS.map((o) => (
              <div key={o.title} className="border-t border-black/15 py-6">
                <dt className="text-lg font-bold text-black">{o.title}</dt>
                <dd className="mt-2 leading-relaxed text-black/60">{o.text}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#contacto"
            className="mt-6 inline-flex rounded-full bg-black px-8 py-4 text-base font-bold text-white transition-colors hover:bg-black/80"
          >
            Cuéntanos qué necesitas
          </a>
        </Reveal>
      </div>
    </section>
  );
}
