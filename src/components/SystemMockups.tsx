"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// Dibujos animados de cada parte del sistema. Son ilustraciones, no datos de clientes.

const stage: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.35, delayChildren: 0.25 } },
};

const pop: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] } },
};

const grow: Variants = {
  hidden: { opacity: 0, scaleX: 0 },
  show: { opacity: 1, scaleX: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

function Stage({ children, className }: { children: ReactNode; className: string }) {
  return (
    <motion.div
      aria-hidden="true"
      variants={stage}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={`h-full w-full rounded-[1.4rem] bg-white/[0.06] p-5 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <motion.path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0 },
          show: { pathLength: 1, transition: { duration: 0.4, delay: 0.2 } },
        }}
      />
    </svg>
  );
}

export function WebMockup() {
  return (
    <Stage className="flex flex-col gap-3">
      <div className="mb-1 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full bg-white/30" />
        ))}
      </div>
      <motion.div variants={grow} className="h-4 w-2/3 origin-left rounded bg-white/80" />
      <motion.div variants={grow} className="h-2.5 w-full origin-left rounded bg-white/25" />
      <motion.div variants={grow} className="h-2.5 w-5/6 origin-left rounded bg-white/25" />
      <div className="mt-2 grid grid-cols-2 gap-3">
        <motion.div variants={pop} className="rounded-xl border border-white/15 px-3 py-2.5 text-xs text-white/55">
          Tu nombre
        </motion.div>
        <motion.div variants={pop} className="rounded-xl border border-white/15 px-3 py-2.5 text-xs text-white/55">
          Tu teléfono
        </motion.div>
      </div>
      <motion.div variants={pop} className="rounded-xl border border-white/15 px-3 py-2.5 text-xs text-white/55">
        Cuéntanos tu caso
      </motion.div>
      <motion.div variants={pop} className="w-fit rounded-full bg-white px-5 py-2 text-xs font-bold text-black">
        Reservar
      </motion.div>
    </Stage>
  );
}

export function ChatMockup() {
  return (
    <Stage className="flex flex-col justify-center gap-3 text-sm">
      <motion.p variants={pop} className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-white/15 px-4 py-2.5 text-white">
        Hola, ¿tenéis hueco el jueves?
      </motion.p>
      <motion.p variants={pop} className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-black">
        Sí, a las 17:00. ¿Te lo apunto?
      </motion.p>
      <motion.p variants={pop} className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-white/15 px-4 py-2.5 text-white">
        Perfecto, gracias
      </motion.p>
      <motion.div variants={pop} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] px-4 py-3 text-white">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02z" />
          </svg>
        </span>
        <span className="flex-1 leading-tight">
          <span className="block text-sm font-semibold">Llamada contestada</span>
          <span className="block text-xs text-white/55">Asistente de voz con IA</span>
        </span>
        <span className="flex h-5 items-center gap-[3px]" aria-hidden="true">
          {[8, 16, 11, 20, 13, 7].map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-white/70" style={{ height: h }} />
          ))}
        </span>
      </motion.div>
      <motion.div
        variants={pop}
        className="mx-auto flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white"
      >
        <Check />
        Cita en tu calendario
      </motion.div>
      <p className="mt-1 text-center text-[11px] text-white/35">Conversación y llamada de ejemplo</p>
    </Stage>
  );
}

const TASKS = ["Contacto guardado", "Aviso en tu correo", "Seguimiento programado", "CRM al día"];

export function TasksMockup() {
  return (
    <Stage className="flex flex-col justify-center gap-3">
      {TASKS.map((task) => (
        <motion.div key={task} variants={pop} className="flex items-center gap-3 rounded-xl bg-white/[0.07] px-4 py-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-black">
            <Check />
          </span>
          <span className="text-sm text-white/85">{task}</span>
        </motion.div>
      ))}
    </Stage>
  );
}

export function VideoMockup() {
  return (
    <Stage className="flex items-center justify-center gap-5">
      <motion.div
        variants={pop}
        className="relative flex h-full max-h-72 w-36 shrink-0 flex-col items-center justify-end overflow-hidden rounded-3xl border-4 border-white/20 bg-gradient-to-b from-neutral-700 to-neutral-950 p-3"
      >
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5l12 7-12 7z" />
          </svg>
        </span>
        <motion.span variants={pop} className="rounded-md bg-white px-2 py-1 text-[11px] font-extrabold text-black">
          Tus subtítulos
        </motion.span>
        <span className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/20">
          <motion.span
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 3, ease: "linear" } },
            }}
            className="block h-full w-full origin-left bg-white"
          />
        </span>
      </motion.div>
      <div className="flex flex-col gap-2.5">
        {["Reels", "TikTok", "Shorts"].map((format) => (
          <motion.span
            key={format}
            variants={pop}
            className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white"
          >
            <Check />
            {format}
          </motion.span>
        ))}
      </div>
    </Stage>
  );
}

const PHASES = ["Web", "Automatizaciones", "Pruebas", "Entrega"];

export function LaunchMockup() {
  return (
    <Stage className="flex items-center">
      <div className="relative w-full pl-9">
        <motion.span
          variants={{
            hidden: { scaleY: 0 },
            show: { scaleY: 1, transition: { duration: 1.6, ease: "easeInOut" } },
          }}
          className="absolute bottom-4 left-[11px] top-4 w-0.5 origin-top bg-white/40"
        />
        <div className="flex flex-col gap-3">
          {PHASES.map((phase) => (
            <motion.div key={phase} variants={pop} className="relative rounded-xl bg-white/[0.07] px-4 py-3">
              <span className="absolute -left-9 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black">
                <Check />
              </span>
              <span className="text-sm font-semibold text-white">{phase}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Stage>
  );
}
