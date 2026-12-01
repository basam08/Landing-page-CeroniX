"use client";

import { motion } from "framer-motion";

const STEPS = [
  { title: "Tú grabas.", desc: "Con el móvil, sin equipo especial." },
  {
    title: "Ceronix edita.",
    desc: "Cortes, subtítulos, ritmo y formato para YouTube, TikTok e Instagram, con nuestro sistema de edición con IA.",
  },
  {
    title: "Tú revisas y publicas.",
    desc: "Te lo entregamos para que lo veas antes y lo subas desde tus cuentas.",
  },
];

const INCLUDES = ["Edición de vídeo", "Subtítulos", "Formato para cada red", "Calendario de contenidos"];

export default function SocialAI() {
  return (
    <section id="redes-con-ia" className="relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-semibold tracking-wide text-black/50 mb-3">
            REDES CON IA
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance text-black">
            Redes sociales con IA, sin que te quite tiempo.
          </h2>
          <p className="mt-5 text-lg text-black/60 leading-relaxed">
            Grabas tus vídeos. Nosotros los editamos con IA y te los devolvemos
            listos para publicar.
          </p>
        </div>

        <h3 className="text-xl font-bold text-black mb-6">Cómo funciona</h3>
        <ol className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-black/10 bg-black/[0.02] p-7"
            >
              <span className="text-xs font-bold text-black/30 tracking-widest">
                0{i + 1}
              </span>
              <p className="mt-3 text-lg font-bold text-black mb-2">{step.title}</p>
              <p className="text-sm text-black/55 leading-relaxed">{step.desc}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10 rounded-3xl bg-black p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Qué incluye</h3>
            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-white/70">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="shrink-0">
            <p className="text-sm text-white/60 mb-3">Precio: hablemos.</p>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full bg-white hover:bg-white/85 px-6 py-3 text-sm font-semibold text-black transition-colors"
            >
              Hablar sobre redes con IA
            </a>
          </div>
        </div>

        <p className="mt-4 text-xs text-black/45">
          No garantizamos resultados concretos de alcance ni de ventas.
        </p>
      </div>
    </section>
  );
}
