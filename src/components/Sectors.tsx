"use client";

import { motion } from "framer-motion";

// Iconos en un lienzo de 24 x 24.
const SECTORS = [
  {
    title: "Clínicas y Negocios Locales",
    line: "Citas automáticas 24/7 en tu calendario sin recepcionista.",
    icon: "M7 2v2M17 2v2M3 8h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2zM12 12v6M9 15h6",
  },
  {
    title: "Inmobiliarias",
    line: "Filtro automático de compradores y reserva de visitas.",
    icon: "M3 11l9-8 9 8M5 10v10a1 1 0 001 1h12a1 1 0 001-1V10M10 21v-6h4v6",
  },
  {
    title: "Consultoría B2B",
    line: "Cualificación de leads y agendamiento directo de demos.",
    icon: "M4 7h16a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zM9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18",
  },
  {
    title: "Marcas Personales e Infoproductos",
    line: "Embudos de venta y edición constante para redes.",
    icon: "M4 4h16l-6 8v7l-4 2v-9z",
  },
];

export default function Sectors() {
  return (
    <section id="sectores" className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <h2 className="max-w-2xl mb-10 text-3xl md:text-4xl font-extrabold tracking-tight text-balance text-black">
          Un sistema adaptable a tu negocio
        </h2>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SECTORS.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-black/10 bg-black/[0.02] p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d={s.icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="mb-1 font-bold text-black">{s.title}</p>
              <p className="text-sm text-black/55 leading-relaxed">{s.line}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
