"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const FLOW = [
  "Te ven en redes",
  "Entran en tu web",
  "Escriben por WhatsApp",
  "La cita queda en tu calendario",
  "Se hace el seguimiento",
];

const WEB_HUB = [
  "Web de captación para explicar lo que haces",
  "Reservas o ventas desde la propia web",
  "Formulario para que cada persona cuente su caso",
];

const ENGINE = [
  {
    title: "WhatsApp y citas",
    desc: "Responde los mensajes, filtra lo que pide cada persona y apunta la cita en tu calendario.",
    items: ["Respuestas por WhatsApp", "Filtro antes de pasarte el presupuesto", "Citas en tu calendario"],
  },
  {
    title: "Seguimiento y tareas repetidas",
    desc: "Lo que haces a mano una y otra vez pasa a hacerse solo, con las herramientas que ya usas.",
    items: ["Seguimiento de cada contacto", "Tu correo y tu CRM conectados", "Sin migrar nada"],
  },
];

const SOCIAL_STEPS = [
  { title: "Tú grabas", desc: "Con el móvil" },
  { title: "Ceronix edita", desc: "Cortes, subtítulos y formato" },
  { title: "Tú revisas y publicas", desc: "Tienes la última palabra" },
];

const SOCIAL_INCLUDES = [
  "Edición de vídeo",
  "Subtítulos dinámicos",
  "Formato para Reels/TikTok/Shorts",
  "Calendario de contenidos",
];

const START = [
  { title: "Web", desc: "Montamos tu Web Hub" },
  { title: "Automatizaciones", desc: "Conectamos WhatsApp y calendario" },
  { title: "Pruebas", desc: "Lo probamos antes de usarlo" },
  { title: "Entrega", desc: "Te lo damos funcionando y pasa a mantenimiento" },
];

const card = "rounded-2xl border border-black/10 bg-black/[0.02] p-6";

function Layer({ number, title, intro, children }: { number: string; title: string; intro: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="grid gap-6 border-t border-black/10 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12"
    >
      <div>
        <p className="text-xs font-bold tracking-widest text-black/35">CAPA {number}</p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-black">{title}</h3>
        <p className="mt-2 text-sm text-black/55">{intro}</p>
      </div>
      <div className="min-w-0 space-y-4">{children}</div>
    </motion.div>
  );
}

function Items({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm text-black/65">
          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-black/50" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function System() {
  return (
    <section id="nuestro-sistema" className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-black/50">NUESTRO SISTEMA</p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-balance text-black">
            ¿Tu negocio te da la vida o te la está quitando?
          </h2>
          <p className="mt-6 text-lg text-black/60 leading-relaxed">
            Montaste esto para vivir de lo que te gusta, no para contestar mensajes a medianoche. Te ayudamos a
            responder, dar citas y preparar tus redes, para que recuperes tiempo para ti.
          </p>
        </div>

        <div className="mt-10">
          <p className="mb-3 text-sm font-semibold text-black">Cómo funciona de principio a fin</p>
          <ol className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center">
            {FLOW.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-black/15 px-4 py-2 text-sm font-medium text-black/75">
                  {step}
                </span>
                {i < FLOW.length - 1 && (
                  <span aria-hidden="true" className="hidden text-black/30 md:inline">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 space-y-12">
          <Layer number="1" title="Web Hub" intro="Tu web, abierta las 24 horas. Es donde llega la gente.">
            <div className={card}>
              <Items items={WEB_HUB} />
            </div>
          </Layer>

          <Layer number="2" title="Motor de Crecimiento" intro="Lo que hay detrás de la web: atender, organizar y darte a conocer.">
            <div className="grid gap-4 sm:grid-cols-2">
              {ENGINE.map((block) => (
                <div key={block.title} className={card}>
                  <h4 className="text-lg font-bold text-black">{block.title}</h4>
                  <p className="mt-1 mb-4 text-sm text-black/55">{block.desc}</p>
                  <Items items={block.items} />
                </div>
              ))}
            </div>

            {/* El enlace «Redes con IA» del menú y del pie llega aquí */}
            <div id="redes-con-ia" className={`${card} scroll-mt-24`}>
              <h4 className="text-lg font-bold text-black">Redes con IA</h4>
              <p className="mt-1 text-sm text-black/55">Redes sociales al día sin que te quiten tiempo.</p>
              <ol className="mt-4 grid gap-3 lg:grid-cols-3">
                {SOCIAL_STEPS.map((step, i) => (
                  <li key={step.title} className="rounded-xl border border-black/10 bg-white p-4">
                    <span className="text-xs font-bold tracking-widest text-black/30">0{i + 1}</span>
                    <p className="mt-1 font-bold text-black">{step.title}</p>
                    <p className="mt-0.5 text-sm text-black/55">{step.desc}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm font-medium text-black/70">{SOCIAL_INCLUDES.join(" · ")}</p>
            </div>
          </Layer>

          <Layer
            number="3"
            title="Arranque en 2 semanas"
            intro="Primera versión en torno a 2 semanas; puede variar según el proyecto."
          >
            <ol className="grid gap-4 sm:grid-cols-2">
              {START.map((step, i) => (
                <li key={step.title} className={card}>
                  <span className="text-xs font-bold tracking-widest text-black/30">PASO {i + 1}</span>
                  <p className="mt-2 text-lg font-bold text-black">{step.title}</p>
                  <p className="mt-1 text-sm text-black/55">{step.desc}</p>
                </li>
              ))}
            </ol>
            <p className="text-sm text-black/55">Las condiciones del mantenimiento se explican antes de firmar.</p>
          </Layer>
        </div>

        <div className="mt-14 border-t border-black/10 pt-10 text-center">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-full bg-black hover:bg-black/80 px-7 py-3.5 text-base font-semibold text-white transition-colors"
          >
            Cuéntanos tu caso
          </a>
          <p className="mt-4 text-xs text-black/45">No prometemos cifras de alcance ni de ventas.</p>
        </div>
      </div>
    </section>
  );
}
