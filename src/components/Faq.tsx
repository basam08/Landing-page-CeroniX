"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import SectionFade from "./SectionFade";

const FAQS = [
  {
    q: "¿Quién es Basam El Sbeiai?",
    a: "Basam El Sbeiai es el fundador y CEO de Ceronix. Con 18 años, está construyendo Ceronix desde cero mientras continúa sus estudios, combinando desarrollo de software, aplicaciones e inteligencia artificial. También ha creado Mentemprende, una aplicación educativa centrada en emprendimiento.",
  },
  {
    q: "¿Qué es el Sistema de Crecimiento?",
    a: "Es la combinación de tres cosas: tu web (con reservas o ventas), automatización de tareas y atención al cliente, y redes sociales con vídeo editado con IA.",
  },
  {
    q: "¿Qué otros servicios ofrecéis?",
    a: "Chatbots, aplicaciones, bots de llamada con IA y redes con IA. También trabajamos que te encuentren en Google, en Google Maps, en las respuestas de las IA y, si tienes app, en las tiendas de apps.",
  },
  {
    q: "¿Podéis ponerme el primero en Google o en Google Maps?",
    a: "No podemos prometerlo, ni nosotros ni nadie. Google no vende puestos en sus resultados locales. Lo que hacemos es dejar bien tu web y tu ficha, medir tu visibilidad y enseñarte cómo cambia.",
  },
  {
    // TODO: Basam debe confirmar las condiciones (permanencia y mantenimiento).
    q: "¿Cuánto tarda la implementación y hay permanencia?",
    a: "La primera versión está en torno a 2 semanas; el plazo puede variar según el proyecto. La duración y las condiciones se acuerdan en cada contrato y se explican antes de firmar.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

function FaqItem({ f, index }: { f: (typeof FAQS)[number]; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="rounded-2xl border border-black/10 overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-semibold text-black">{f.q}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className={`shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          <path
            d="M12 5v14M5 12h14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-black/60 leading-relaxed">{f.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="relative bg-white pt-44 pb-24 md:pt-60 md:pb-32">
      <SectionFade from="black" short />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-16">
          <p className="text-sm font-semibold tracking-wide text-black/50 mb-3">
            PREGUNTAS FRECUENTES
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance text-black">
            Lo que más nos preguntan.
          </h2>
        </Reveal>

        <div className="space-y-4">
          {FAQS.map((f, i) => (
            <FaqItem key={f.q} f={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
