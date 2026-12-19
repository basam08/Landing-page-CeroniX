"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionFade from "./SectionFade";
import Reveal from "./Reveal";
import VisionGraphic from "./VisionGraphic";

export default function Vision() {
  return (
    <section className="relative bg-black pt-44 pb-24 md:pt-60 md:pb-32 overflow-hidden">
      <SectionFade from="white" short />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.1fr_1fr] lg:px-10">
        <div>
        <Reveal className="max-w-2xl mb-16">
          <p className="text-sm font-semibold tracking-wide text-white/50 mb-3">
            NUESTRA VISIÓN — RUMBO A 2030
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance text-white">
            No queremos limitarnos a desarrollar software para empresas.
          </h2>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl space-y-5 text-white/65 text-lg leading-relaxed"
        >
          <p>
            Nuestra visión es construir tecnología capaz de transformar la
            forma en la que los negocios trabajan, utilizando la
            inteligencia artificial para automatizar procesos, mejorar la
            relación con sus clientes y crear nuevas oportunidades de
            crecimiento.
          </p>
          <p>
            Empezamos por los negocios que trabajan con cita. Un hueco
            vacío en la agenda es tiempo que no vuelve, y queremos
            ayudarles a llenarlo y a ver cada mes, con sus propios datos,
            qué ha cambiado.
          </p>
          <p>
            A largo plazo, queremos que todo eso sea un sistema propio, la
            Licencia Ceronix: cada local tendrá el suyo, y sus datos
            seguirán siendo suyos.
          </p>
          <Link
            href="/ceronix-2030"
            className="inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-black"
          >
            Ver el plan hasta 2030 →
          </Link>
        </motion.div>
        </div>
        <VisionGraphic />
      </div>
    </section>
  );
}
