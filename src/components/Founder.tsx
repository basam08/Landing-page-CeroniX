"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const SITE_URL = "https://ceronix.es";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Basam El Sbeiai",
  jobTitle: "Fundador y CEO",
  worksFor: {
    "@type": "Organization",
    name: "Ceronix",
    url: SITE_URL,
  },
  image: `${SITE_URL}/basam-el-sbeiai-ceo.png`,
  url: `${SITE_URL}/#nuestro-equipo`,
  description:
    "Fundador y CEO de Ceronix, empresa tecnológica enfocada en el desarrollo de software, aplicaciones y soluciones basadas en inteligencia artificial.",
};

export default function Founder() {
  return (
    <section id="nuestro-equipo" className="relative bg-white py-16 md:py-24">
      {/* Los enlaces antiguos a #sobre-mi siguen llegando aquí */}
      <span id="sobre-mi" className="absolute top-0" aria-hidden="true" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-6 lg:px-10 grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-center"
      >
        <div className="relative mx-auto w-full max-w-[220px] aspect-square rounded-3xl bg-gradient-to-br from-black via-black to-neutral-900 border border-black/10 overflow-hidden shadow-xl shadow-black/10">
          <Image
            src="/basam-el-sbeiai-ceo.png"
            alt="Basam El Sbeiai, fundador y CEO de Ceronix"
            fill
            sizes="220px"
            className="object-cover object-top"
          />
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance text-black">
            Sobre Basam El Sbeiai
          </h2>
          <p className="mt-2 text-sm font-semibold text-black/45 tracking-wide">
            FUNDADOR &amp; CEO DE CERONIX
          </p>
          <p className="mt-4 text-black/65 leading-relaxed">
            Combino desarrollo de software e inteligencia artificial para ahorrar
            tiempo a negocios reales.
          </p>
          <Link
            href="/nosotros"
            className="mt-4 inline-block text-sm font-semibold text-black underline underline-offset-4 hover:text-black/60"
          >
            Visión 2030 y Mentemprende
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
