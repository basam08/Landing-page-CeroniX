"use client";

import { motion } from "framer-motion";
import SystemDashboard from "./SystemDashboard";
import SectionFade from "./SectionFade";

const CAPTIONS = [
  {
    title: "Web Hub",
    desc: "Tu web con reservas o ventas, abierta las 24 horas",
  },
  {
    title: "Motor de Crecimiento",
    desc: "Respuestas, citas, tareas repetidas y redes con vídeo hecho con IA",
  },
  {
    title: "Arranque en 2 semanas",
    desc: "Primera versión en torno a 2 semanas; puede variar según el proyecto",
  },
];

// Herramientas con las que se conecta el sistema (iconos en un lienzo de 24 x 24).
const TOOLS = [
  {
    label: "WhatsApp",
    icon: "M12 2a10 10 0 00-8.6 15L2 22l5.1-1.3A10 10 0 1012 2zm5 13.4c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.5-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 1-2.1c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.7.8 1.9.1.1.1.3 0 .5-.1.2-.2.3-.3.5l-.5.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.7-.8c.2-.3.4-.2.7-.1l1.7.8c.2.1.4.2.5.3.1.2.1.7-.1 1.3z",
  },
  {
    label: "Calendario",
    icon: "M7 2v2M17 2v2M3 8h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
  },
  { label: "Email", icon: "M3 5h18v14H3V5zm0 0l9 7 9-7" },
  { label: "CRM", icon: "M4 19V5a2 2 0 012-2h8l6 6v10a2 2 0 01-2 2H6a2 2 0 01-2-2zM14 3v6h6" },
  {
    label: "Instagram",
    icon: "M8 3h8a5 5 0 015 5v8a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5zM12 8.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM17 7h.01",
  },
  { label: "TikTok", icon: "M14 3v11.5a3.5 3.5 0 11-3.5-3.5M14 3c.4 2.8 2.2 4.6 5 5" },
  { label: "YouTube", icon: "M3 8a3 3 0 013-3h12a3 3 0 013 3v8a3 3 0 01-3 3H6a3 3 0 01-3-3zM10 9l5 3-5 3z" },
];

export default function GrowthOverview() {
  return (
    <section id="sistema-de-crecimiento" className="relative bg-white py-16 md:py-24">
      {/* Los enlaces antiguos a #sistema siguen llegando aquí */}
      <span id="sistema" className="absolute top-0" aria-hidden="true" />
      <SectionFade from="black" />
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative h-[480px] md:h-[520px] rounded-3xl bg-black overflow-hidden shadow-2xl"
        >
          <SystemDashboard />
        </motion.div>

        <div className="mt-10 grid md:grid-cols-3 gap-8 border-t border-black/10 pt-10">
          {CAPTIONS.map((c) => (
            <div key={c.title}>
              <p className="font-semibold text-black mb-1">{c.title}</p>
              <p className="text-sm text-black/55">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-black/10 pt-8 text-center">
          <ul className="flex flex-wrap justify-center gap-2">
            {TOOLS.map((t) => (
              <li
                key={t.label}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3.5 py-2 text-sm font-medium text-black/70"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d={t.icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t.label}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-black/55">
            Se conecta con lo que ya usas — sin migrar nada ni tocar lo que ya funciona.
          </p>
        </div>
      </div>
    </section>
  );
}
