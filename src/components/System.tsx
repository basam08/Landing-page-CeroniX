"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { ChatMockup, LaunchMockup, TasksMockup, VideoMockup, WebMockup } from "./SystemMockups";

const FLOW = [
  "Te ven en redes",
  "Entran en tu web",
  "Escriben por WhatsApp",
  "La cita queda en tu calendario",
  "Se hace el seguimiento",
];

type Block = {
  id?: string;
  eyebrow: string;
  title: string;
  desc: string;
  points: string[];
  note?: string;
  Mockup: () => ReactNode;
};

const BLOCKS: Block[] = [
  {
    eyebrow: "CAPA 1 · WEB HUB",
    title: "Tu web, abierta las 24 horas",
    desc: "Es donde llega la gente.",
    points: [
      "Web de captación para explicar lo que haces",
      "Reservas o ventas desde la propia web",
      "Formulario para que cada persona cuente su caso",
    ],
    Mockup: WebMockup,
  },
  {
    eyebrow: "CAPA 2 · MOTOR DE CRECIMIENTO",
    title: "WhatsApp, llamadas y citas",
    desc: "Responde los mensajes y también las llamadas, filtra lo que pide cada persona y apunta la cita en tu calendario.",
    points: ["Respuestas por WhatsApp", "También por llamada, con un asistente de voz con IA", "Filtro antes de pasarte el presupuesto", "Citas en tu calendario"],
    Mockup: ChatMockup,
  },
  {
    eyebrow: "CAPA 2 · MOTOR DE CRECIMIENTO",
    title: "Seguimiento y tareas repetidas",
    desc: "Lo que haces a mano una y otra vez pasa a hacerse solo, con las herramientas que ya usas.",
    points: ["Seguimiento de cada contacto", "Tu correo y tu CRM conectados", "Sin migrar nada"],
    Mockup: TasksMockup,
  },
  {
    // El enlace «Redes con IA» del menú y del pie llega aquí
    id: "redes-con-ia",
    // B1: extra para clientes que ya trabajan con nosotros, sin protagonismo
    eyebrow: "EXTRA · PARA CLIENTES DEL SISTEMA",
    title: "Redes con IA",
    desc: "Redes sociales al día sin que te quiten tiempo.",
    points: [
      "Tú grabas con el móvil",
      "Ceronix edita: cortes, subtítulos dinámicos y formato para Reels/TikTok/Shorts",
      "Tú revisas y publicas: tienes la última palabra",
    ],
    note: "Incluye edición de vídeo y calendario de contenidos.",
    Mockup: VideoMockup,
  },
  {
    eyebrow: "CAPA 3 · ARRANQUE EN 2 SEMANAS",
    title: "Tu primera versión",
    desc: "Primera versión en torno a 2 semanas; puede variar según el proyecto.",
    points: [
      "Web: montamos tu Web Hub",
      "Automatizaciones: conectamos WhatsApp y calendario",
      "Pruebas: lo probamos antes de usarlo",
      "Entrega: te lo damos funcionando y pasa a mantenimiento",
    ],
    note: "Las condiciones del mantenimiento se explican antes de firmar.",
    Mockup: LaunchMockup,
  },
];

export default function System() {
  return (
    <section id="nuestro-sistema" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-black/50">NUESTRO SISTEMA</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance text-black">
            Nuestro sistema, explicado entero.
          </h2>
          <p className="mt-6 text-lg text-black/60 leading-relaxed">
            Montaste esto para vivir de lo que te gusta, no para contestar mensajes a medianoche. Te ayudamos a
            responder, dar citas y preparar tus redes, para que recuperes tiempo para ti.
          </p>
        </Reveal>

        <div className="mt-10">
          <p className="mb-3 text-sm font-semibold text-black">Cómo funciona de principio a fin</p>
          <motion.ol
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.25 } } }}
            className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center"
          >
            {FLOW.map((step, i) => (
              <motion.li
                key={step}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.45 } },
                }}
                className="flex items-center gap-2"
              >
                <span className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white">{step}</span>
                {i < FLOW.length - 1 && (
                  <span aria-hidden="true" className="hidden text-black/30 md:inline">
                    →
                  </span>
                )}
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <div className="mt-20 space-y-20 md:space-y-28">
          {BLOCKS.map((block, i) => {
            const flipped = i % 2 === 1;
            return (
              <div key={block.title} id={block.id} className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2">
                <Reveal from={flipped ? "right" : "left"} className={`min-w-0 ${flipped ? "lg:order-2" : ""}`}>
                  <div className="h-80 md:h-96 rounded-3xl bg-black p-1 shadow-2xl shadow-black/20">
                    <block.Mockup />
                  </div>
                </Reveal>

                <Reveal from={flipped ? "left" : "right"} delay={0.15} className="min-w-0">
                  <p className="mb-2 text-sm font-bold tracking-widest text-black/45">{block.eyebrow}</p>
                  <h3 className="mb-4 text-2xl md:text-3xl font-bold text-black">{block.title}</h3>
                  <p className="mb-6 text-black/60 leading-relaxed">{block.desc}</p>
                  <ul className="space-y-2">
                    {block.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm text-black/65">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black/30" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {block.note && <p className="mt-5 text-sm font-medium text-black/70">{block.note}</p>}
                </Reveal>
              </div>
            );
          })}
        </div>

        <Reveal className="mt-20 border-t border-black/10 pt-10 text-center">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-full bg-black hover:bg-black/80 px-7 py-3.5 text-base font-semibold text-white transition-all hover:scale-105"
          >
            Cuéntanos tu caso
          </a>
          <p className="mt-4 text-xs text-black/45">No prometemos cifras de alcance ni de ventas.</p>
        </Reveal>
      </div>
    </section>
  );
}
