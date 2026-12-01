"use client";

import { motion } from "framer-motion";

const COMMITMENTS = [
  { title: "Respuesta en 24 h" },
  { title: "Implementación transparente" },
  { title: "Acceso directo a quien lo construye" },
  { title: "Primera versión en torno a 2 semanas", note: "El plazo puede variar según el proyecto" },
];

export default function Metrics() {
  return (
    <section id="numeros" className="relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance text-black">
            Nuestros compromisos.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMITMENTS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-black/10 bg-black/[0.02] p-6"
            >
              <p className="text-xl md:text-2xl font-extrabold text-black leading-tight">{c.title}</p>
              {c.note && <p className="mt-3 text-xs text-black/45">{c.note}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
