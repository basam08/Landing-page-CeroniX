"use client";

import { motion, useReducedMotion } from "framer-motion";

// Camino a 2030: una línea que se dibuja sola con tres pasos. Sin fechas ni cifras:
// es la visión, no una promesa.
const PATH = "M 40 420 C 150 420, 120 300, 200 262 S 310 150, 340 64";

// Cada texto va en el lado libre de su punto, sin pisar la línea.

const STEPS = [
  { x: 40, y: 420, delay: 0.2, tag: "HOY", text: "Automatización con IA para negocios", place: "below" as const },
  { x: 200, y: 262, delay: 1.0, tag: "LO SIGUIENTE", text: "Llenar los huecos vacíos de tu agenda", place: "left" as const },
  { x: 340, y: 64, delay: 1.8, tag: "RUMBO A 2030", text: "Licencia Ceronix para cada local", place: "left" as const },
];

const W = 400;
const H = 500;

export default function VisionGraphic() {
  const reduce = useReducedMotion();
  const view = { once: true, margin: "-80px" } as const;

  return (
    // Un solo disparo para todo el gráfico: los pasos aparecen en orden con sus retrasos
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={view}
      className="relative mx-auto w-full max-w-md"
      style={{ aspectRatio: `${W} / ${H}` }}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="vision-line" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>
          <radialGradient id="vision-glow">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="vision-fade">
            <stop offset="40%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>
          <mask id="vision-mask">
            <rect width={W} height={H} fill="url(#vision-fade)" />
          </mask>
          <pattern id="vision-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeOpacity="0.05" />
          </pattern>
        </defs>

        <rect width={W} height={H} fill="url(#vision-grid)" mask="url(#vision-mask)" />

        {/* Camino de fondo (punteado) y camino que se dibuja */}
        <path d={PATH} fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="2" strokeDasharray="4 8" />
        <motion.path
          d={PATH}
          fill="none"
          stroke="url(#vision-line)"
          strokeWidth="3"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: reduce ? 1 : 0 }, show: { pathLength: 1 } }}
          transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
        />

        {/* Luz que recorre el camino una vez dibujado */}
        {!reduce && (
          <motion.g variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} transition={{ delay: 2.3 }}>
            <circle r="16" fill="url(#vision-glow)">
              <animateMotion dur="3.6s" repeatCount="indefinite" path={PATH} />
            </circle>
            <circle r="3.5" fill="#ffffff">
              <animateMotion dur="3.6s" repeatCount="indefinite" path={PATH} />
            </circle>
          </motion.g>
        )}

        {/* Pasos */}
        {STEPS.map((s, i) => {
          const last = i === STEPS.length - 1;
          return (
            <motion.g
              key={s.tag}
              variants={{ hidden: { opacity: 0, scale: reduce ? 1 : 0.4 }, show: { opacity: 1, scale: 1 } }}
              transition={{ delay: reduce ? 0 : s.delay, type: "spring", stiffness: 260, damping: 18 }}
              style={{ transformOrigin: `${s.x}px ${s.y}px` }}
            >
              {last ? (
                <>
                  {!reduce && (
                    <circle cx={s.x} cy={s.y} r="30" fill="none" stroke="#ffffff" strokeOpacity="0.4">
                      <animate attributeName="r" values="30;52" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="stroke-opacity" values="0.4;0" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <circle cx={s.x} cy={s.y} r="30" fill="#000" stroke="#ffffff" strokeWidth="2" />
                  {/* Agenda con el hueco ya lleno */}
                  <path
                    d={`M ${s.x - 6} ${s.y - 16} V ${s.y - 9} M ${s.x + 6} ${s.y - 16} V ${s.y - 9}`}
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <rect x={s.x - 14} y={s.y - 12} width="28" height="26" rx="5" fill="#ffffff" />
                  <path d={`M ${s.x - 14} ${s.y - 4} H ${s.x + 14}`} stroke="#000" strokeWidth="2" />
                  <path
                    d={`M ${s.x - 6} ${s.y + 5} L ${s.x - 2} ${s.y + 9} L ${s.x + 6} ${s.y}`}
                    fill="none"
                    stroke="#000"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              ) : (
                <>
                  <circle cx={s.x} cy={s.y} r="14" fill="#000" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
                  <circle cx={s.x} cy={s.y} r="6" fill="#ffffff" />
                </>
              )}
            </motion.g>
          );
        })}
      </svg>

      {/* Textos de cada paso (HTML para que se lean bien en móvil) */}
      {STEPS.map((s, i) => {
        const gap = i === STEPS.length - 1 ? 44 : 26;
        const style =
          s.place === "below"
            ? { left: `${((s.x - 14) / W) * 100}%`, top: `${((s.y + 24) / H) * 100}%` }
            : { right: `${((W - s.x + gap) / W) * 100}%`, top: `${((s.y - (i === 1 ? 62 : 30)) / H) * 100}%` };
        return (
          <motion.div
            key={s.tag}
            variants={{ hidden: { opacity: 0, y: reduce ? 0 : 10 }, show: { opacity: 1, y: 0 } }}
            transition={{ delay: reduce ? 0 : s.delay + 0.25, duration: 0.5 }}
            className={`absolute w-36 sm:w-48 ${s.place === "left" ? "text-right" : ""}`}
            style={style}
          >
            <p className="mb-1 text-[11px] font-bold tracking-widest text-white/45">{s.tag}</p>
            <p className="text-sm font-semibold leading-snug text-white">{s.text}</p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
