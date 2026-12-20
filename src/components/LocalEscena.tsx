"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

// Local de ejemplo visto por dentro (lienzo de 1000 x 520, suelo en y=440).
// El paso va de 0 a 7 y coincide con STOPS en LocalCompleto.tsx.
const FLOOR = 440;

// Dónde está el cliente en cada paso.
const CLIENT = [
  { x: 70, y: 0 },
  { x: 205, y: 0 },
  { x: 120, y: 0 },
  { x: 372, y: 0 },
  { x: 640, y: -22 },
  { x: 760, y: 0 },
  { x: 925, y: 0 },
  { x: 925, y: 0 },
];

// Cable desde el sistema hasta cada punto.
const WIRES = [
  "M560 62 H70 V215",
  "M560 62 H285 V262",
  "M560 62 H425 V318",
  "M560 62 H490 V282",
  "M560 62 H712 V300",
  "M560 62 H828 V306",
  "M560 62 H895 V316",
];

function Persona({ tone = "fill-white", walking = false, seated = false }: { tone?: string; walking?: boolean; seated?: boolean }) {
  const leg = (dir: number) => ({
    style: { transformBox: "fill-box", originX: 0.5, originY: 0 } as const,
    initial: false as const,
    animate: walking ? { rotate: [0, 22 * dir, 0, -22 * dir, 0] } : { rotate: 0 },
    transition: walking ? { duration: 0.55, repeat: Infinity, ease: "linear" as const } : { duration: 0.15 },
  });
  return (
    <g className={tone}>
      <circle cx="0" cy="-108" r="15" />
      <path d="M-18 -50 V-72 A18 18 0 0 1 18 -72 V-50 Z" />
      {!seated && (
        <>
          <motion.rect x="-13" y="-54" width="11" height="54" rx="5" {...leg(1)} />
          <motion.rect x="2" y="-54" width="11" height="54" rx="5" {...leg(-1)} />
        </>
      )}
    </g>
  );
}

function Globo({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <motion.g initial={false} animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }} transition={{ duration: 0.4, delay: show ? 0.5 : 0 }}>
      {children}
    </motion.g>
  );
}

export default function LocalEscena({ step, reduced }: { step: number; reduced: boolean }) {
  // «at» es donde ya ha llegado el cliente: mientras no coincide con su destino, camina.
  const [at, setAt] = useState(0);
  const walking = !reduced && CLIENT[at].x !== CLIENT[step].x;
  useEffect(() => {
    const t = window.setTimeout(() => setAt(step), 1150);
    return () => window.clearTimeout(t);
  }, [step]);
  // Paso de los sellos: 0 suma el sello, 1 acepta los avisos, 2 coge el móvil y le llega uno.
  const [scene, setScene] = useState({ step: 0, stage: 0 });
  useEffect(() => {
    if (step !== 6) {
      // Al salir se reinicia, para que «Ver otra vez» empiece desde el sello
      const reset = window.setTimeout(() => setScene({ step: 0, stage: 0 }), 0);
      return () => window.clearTimeout(reset);
    }
    const timers = [
      window.setTimeout(() => setScene({ step: 6, stage: 1 }), 2400),
      window.setTimeout(() => setScene({ step: 6, stage: 2 }), 3900),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [step]);
  const stage = step === 7 || (step === 6 && reduced) ? 2 : step === 6 && scene.step === 6 ? scene.stage : 0;
  const notified = stage === 2;
  const move = { duration: reduced ? 0 : 1.15, ease: "easeInOut" as const };
  const lit = (i: number) => (step === i ? "fill-white" : "fill-neutral-500");

  return (
    <svg viewBox="0 0 1000 520" className="block w-full" aria-hidden="true">
      {/* Calle y suelo */}
      <path d={`M0 ${FLOOR} H1000`} className="stroke-white/60" strokeWidth="2" />
      <g className="stroke-white/15" strokeWidth="3" strokeDasharray="26 20">
        <path d="M0 484 H1000" />
      </g>

      {/* Edificio */}
      <rect x="236" y="130" width="744" height={FLOOR - 130} className="fill-white/[0.06] stroke-white/50" strokeWidth="2" />
      <rect x="226" y="114" width="764" height="18" rx="3" className="fill-white" />
      <path d="M236 132 h110 l-14 30 h-110 Z" className="fill-white/80" />
      <g className="stroke-black" strokeWidth="9">
        <path d="M258 132 l-14 30 M291 132 l-14 30 M324 132 l-14 30" />
      </g>

      {/* Cristal con el código */}
      <rect x="250" y="176" width="72" height={FLOOR - 176} className="fill-white/10 stroke-white/50" strokeWidth="2" />
      <path d="M260 236 L300 190 M262 262 L314 202" className="stroke-white/25" strokeWidth="2" />
      <g className={lit(1)}>
        <rect x="266" y="296" width="38" height="38" rx="4" />
      </g>
      <g className="fill-black">
        <rect x="271" y="301" width="10" height="10" />
        <rect x="289" y="301" width="10" height="10" />
        <rect x="271" y="319" width="10" height="10" />
        <rect x="285" y="315" width="5" height="5" />
        <rect x="294" y="323" width="5" height="6" />
        <rect x="285" y="324" width="5" height="5" />
      </g>

      {/* Recepción: teléfono, agenda y persona que atiende */}
      <g transform="translate(448 440)">
        <Persona tone="fill-neutral-600" />
      </g>
      <rect x="402" y="372" width="128" height={FLOOR - 372} rx="4" className="fill-neutral-800 stroke-white/50" strokeWidth="2" />
      <rect x="414" y="334" width="22" height="38" rx="4" className={lit(2)} />
      <rect x="418" y="340" width="14" height="24" className="fill-black" />
      <rect x="458" y="302" width="64" height="50" rx="5" className={lit(3)} />
      <rect x="484" y="352" width="12" height="20" className={lit(3)} />
      <g className="fill-black/75">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <motion.rect
            key={n}
            x={465 + (n % 3) * 18}
            y={310 + Math.floor(n / 3) * 19}
            width="14"
            height="14"
            rx="2"
            initial={false}
            animate={{ opacity: step >= 3 || n === 1 || n === 3 ? 1 : 0.2 }}
            transition={{ duration: 0.3, delay: step === 3 ? 0.6 + n * 0.1 : 0 }}
          />
        ))}
      </g>

      {/* Espejo, sillón, peluquero y móvil grabando */}
      <rect x="596" y="186" width="88" height="128" rx="44" className="fill-white/10 stroke-white/50" strokeWidth="2" />
      <g transform="translate(586 440)">
        <Persona tone="fill-neutral-600" />
        {/* El brazo y las tijeras se mueven mientras corta */}
        <motion.g
          initial={false}
          animate={step === 4 && !reduced ? { rotate: [0, -10, 4, -8, 0] } : { rotate: step === 4 ? 0 : 55 }}
          transition={step === 4 && !reduced ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
          style={{ transformBox: "fill-box", originX: 0, originY: 1 }}
        >
          <path d="M10 -74 L38 -108" className="stroke-neutral-600" strokeWidth="11" strokeLinecap="round" />
          <path d="M36 -106 L50 -122 M38 -118 L52 -112" className="stroke-white" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>
      </g>
      <path d={`M712 354 L696 ${FLOOR} M712 354 L728 ${FLOOR} M712 354 V${FLOOR}`} className="stroke-white/60" strokeWidth="3" />
      <rect x="700" y="306" width="24" height="46" rx="5" className={lit(4)} />
      <motion.circle
        cx="712"
        cy="322"
        r="6"
        className="fill-black"
        animate={step === 4 && !reduced ? { opacity: [1, 0.15, 1] } : { opacity: 1 }}
        transition={{ duration: 1.2, repeat: step === 4 && !reduced ? Infinity : 0 }}
      />

      {/* Caja y placa de sellos */}
      <rect x="788" y="372" width="122" height={FLOOR - 372} rx="4" className="fill-neutral-800 stroke-white/50" strokeWidth="2" />
      <rect x="806" y="326" width="44" height="28" rx="4" className={lit(5)} />
      <motion.rect
        x="800"
        y="354"
        height="18"
        rx="2"
        strokeWidth="2"
        className={`${lit(5)} stroke-black`}
        initial={false}
        animate={{ width: step === 5 ? 66 : 56 }}
        transition={{ duration: 0.4, delay: step === 5 ? 1.2 : 0 }}
      />
      <motion.rect
        x="816"
        width="22"
        strokeWidth="2"
        className="fill-white stroke-black"
        initial={false}
        animate={{ y: step === 5 ? 298 : 326, height: step === 5 ? 28 : 0 }}
        transition={{ duration: 0.5, delay: step === 5 ? 1.4 : 0 }}
      />
      <rect x="812" y="331" width="32" height="12" rx="2" className="fill-black/80" />
      <path d="M884 372 L888 336 H906 L902 372 Z" className={lit(6)} />

      {/* Cables */}
      {WIRES.map((d, i) => (
        <g key={d} fill="none" strokeLinejoin="round">
          <path d={d} className={step === i || step === 7 ? "stroke-white" : "stroke-white/15"} strokeWidth="2" />
          {(step === i || step === 7) && !reduced && (
            <motion.path
              d={d}
              className="stroke-white"
              strokeWidth="6"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="0.05 1"
              initial={{ strokeDashoffset: i % 2 ? 0.05 : -1 }}
              animate={{ strokeDashoffset: i % 2 ? -1 : 0.05 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }}
            />
          )}
        </g>
      ))}

      {/* El sistema */}
      <rect x="480" y="36" width="160" height="52" rx="26" className="fill-black stroke-white" strokeWidth={step === 7 ? 5 : 2} />
      <text x="560" y="68" textAnchor="middle" className="fill-white text-[17px] font-extrabold tracking-[0.18em]">
        CERONIX
      </text>

      {/* Cliente */}
      <motion.g initial={false} animate={CLIENT[step]} transition={move}>
        <g transform={`translate(0 ${FLOOR})`}>
          <Persona walking={walking} seated={step === 4 && !walking} />
          {/* Coge el móvil */}
          <motion.g
            initial={false}
            animate={{ opacity: notified ? 1 : 0, y: notified ? 0 : 26 }}
            transition={{ duration: reduced ? 0 : 0.45, ease: "easeOut" }}
          >
            <path d="M10 -74 L24 -64 L31 -80" fill="none" className="stroke-white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <motion.g
              initial={false}
              animate={notified && !reduced ? { rotate: [0, -12, 12, -12, 12, 0] } : { rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              style={{ transformBox: "fill-box", originX: 0.5, originY: 0.5 }}
            >
              <rect x="22" y="-110" width="20" height="34" rx="4" className="fill-black stroke-white" strokeWidth="3" />
              <rect x="26" y="-103" width="12" height="7" rx="2" className="fill-white" />
            </motion.g>
          </motion.g>
        </g>
      </motion.g>
      {/* El sillón tapa las piernas cuando se sienta */}
      <path d="M612 376 h58 a8 8 0 0 1 8 8 v14 h-74 v-14 a8 8 0 0 1 8 -8 Z" className="fill-neutral-700 stroke-white/60" strokeWidth="2" />
      <path d={`M641 398 V${FLOOR - 6} M616 ${FLOOR - 3} H666`} className="stroke-white/60" strokeWidth="5" />

      {/* Lo que pasa en cada punto */}
      <Globo show={step === 0}>
        <rect x="14" y="226" width="196" height="42" rx="21" className="fill-white" />
        <circle cx="38" cy="245" r="7" fill="none" className="stroke-black" strokeWidth="3" />
        <path d="M43 250 l6 6" className="stroke-black" strokeWidth="3" strokeLinecap="round" />
        <text x="58" y="252" className="fill-black text-[14px] font-semibold">
          peluquería cerca
        </text>
      </Globo>
      <Globo show={step === 1}>
        <rect x="60" y="226" width="158" height="62" rx="16" className="fill-white" />
        <text x="78" y="252" className="fill-black/60 text-[13px]">
          Jueves
        </text>
        <text x="78" y="273" className="fill-black text-[15px] font-bold">
          17:30 · Reservar
        </text>
      </Globo>
      <Globo show={step === 2}>
        <rect x="56" y="226" width="170" height="36" rx="16" className="fill-neutral-300" />
        <text x="70" y="249" className="fill-black text-[13px]">
          ¿Puedo ir a las 18:00?
        </text>
        <rect x="84" y="268" width="142" height="36" rx="16" className="fill-white" />
        <text x="100" y="291" className="fill-black text-[13px] font-bold">
          Sí, te la cambio.
        </text>
      </Globo>
      <Globo show={step === 6 && !notified}>
        <rect x="846" y="168" width="130" height="102" rx="14" className="fill-white" />
        <text x="860" y="194" className="fill-black text-[14px] font-bold">
          Avisos
        </text>
        <rect x="926" y="180" width="36" height="20" rx="10" className={`transition-colors duration-300 ${stage >= 1 ? "fill-black" : "fill-neutral-400"}`} />
        <motion.circle
          cy="190"
          r="7"
          className="fill-white"
          initial={false}
          animate={{ cx: stage >= 1 ? 952 : 936 }}
          transition={{ duration: reduced ? 0 : 0.3 }}
        />
        {Array.from({ length: 10 }, (_, n) => (
          <motion.circle
            key={n}
            initial={false}
            animate={{ scale: n === 7 && step === 6 && !reduced ? [0, 1.5, 1] : 1 }}
            transition={{ duration: 0.5, delay: n === 7 ? 1.4 : 0 }}
            cx={865 + (n % 5) * 23}
            cy={220 + Math.floor(n / 5) * 26}
            r="9"
            className={n < 8 ? "fill-black" : "fill-white stroke-black/40"}
            strokeWidth="2"
          />
        ))}
      </Globo>
      {/* La notificación que le llega */}
      <motion.g
        initial={false}
        animate={notified ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        transition={notified && !reduced ? { type: "spring", stiffness: 380, damping: 20, delay: 0.7 } : { duration: 0.15 }}
        style={{ transformBox: "fill-box", originX: 0.88, originY: 1 }}
      >
        <path d="M944 246 L957 268 L962 246 Z" className="fill-white" />
        <rect x="772" y="180" width="204" height="68" rx="16" className="fill-white" />
        <rect x="784" y="196" width="36" height="36" rx="9" className="fill-black" />
        <path
          d="M795 218 h14 M797 218 v-6 a5 5 0 0 1 10 0 v6 M801 222 h2"
          fill="none"
          className="stroke-white"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="830" y="210" className="fill-black text-[14px] font-bold">
          Tu peluquería
        </text>
        <text x="830" y="230" className="fill-black/75 text-[13px]">
          Hueco libre el jueves
        </text>
      </motion.g>
    </svg>
  );
}
