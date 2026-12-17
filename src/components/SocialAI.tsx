"use client";

import { motion } from "framer-motion";

const STEPS = [
  { title: "Tú grabas", desc: "Con el móvil" },
  { title: "Ceronix edita", desc: "Cortes, subtítulos y formato" },
  { title: "Tú revisas y publicas", desc: null },
];

const INCLUDES = [
  "Edición de vídeo",
  "Subtítulos dinámicos",
  "Formato para Reels/TikTok/Shorts",
  "Calendario de contenidos",
];

export default function SocialAI() {
  return (
    <section id="redes-con-ia" className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold tracking-wide text-black/50 mb-3">
            REDES CON IA
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance text-black">
            Redes sociales con IA, sin que te quite tiempo.
          </h2>
        </div>

        <ol className="grid md:grid-cols-3 gap-4">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-black/10 bg-black/[0.02] p-6"
            >
              <span className="text-xs font-bold text-black/30 tracking-widest">
                0{i + 1}
              </span>
              <p className="mt-2 text-lg font-bold text-black">{step.title}</p>
              {step.desc && <p className="mt-1 text-sm text-black/55">{step.desc}</p>}
            </motion.li>
          ))}
        </ol>

        <p className="mt-8 text-sm font-medium text-black/70">{INCLUDES.join(" · ")}</p>

        <a
          href="#contacto"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-black hover:bg-black/80 px-6 py-3 text-sm font-semibold text-white transition-colors"
        >
          Hablar sobre redes con IA
        </a>

        <p className="mt-4 text-xs text-black/45">
          No prometemos cifras de alcance ni de ventas.
        </p>
      </div>
    </section>
  );
}
