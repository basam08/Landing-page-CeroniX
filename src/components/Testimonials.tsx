"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTiltHover } from "@/hooks/useTiltHover";

const CLIENTS = [
  {
    id: "ady",
    name: "ADY Hair Studio",
    // TODO: Basam debe confirmar esta etiqueta.
    label: "Web & Reservas Automáticas",
    logo: "/logo-ady-hair-studio.png",
    logoWidth: 751,
    logoHeight: 560,
    url: "https://adyhairstudio.com",
    imgClass: "h-28 md:h-32",
  },
  {
    id: "anas",
    name: "Anas El Sbeiai",
    // TODO: Basam debe confirmar esta etiqueta ("Redes" incluido).
    label: "Sistema de Captación & Redes",
    logo: "/logo-anas-el-sbeiai-icon.png",
    logoWidth: 89,
    logoHeight: 66,
    url: "https://anaselsbeiai.com",
    imgClass: "h-16 md:h-20",
  },
  {
    id: "holodex",
    name: "HOLODEX",
    // TODO: Basam debe confirmar esta etiqueta.
    label: "Tienda Online & Marketplace",
    logo: "/logo-holodex.png",
    logoWidth: 1319,
    logoHeight: 656,
    url: "https://holodex.shop",
    imgClass: "h-20 md:h-24",
  },
  {
    id: "autohueco",
    name: "AutoHueco",
    // TODO: Basam debe confirmar esta etiqueta.
    label: "Cita online para talleres y lavaderos",
    logo: "/logo-autohueco.png",
    logoWidth: 590,
    logoHeight: 700,
    url: "https://autohueco.es",
    imgClass: "h-24 md:h-28",
  },
  {
    id: "ultimarisa",
    name: "Última Risa",
    // TODO: Basam debe confirmar esta etiqueta.
    label: "Desarrollo personal y emprendimiento",
    logo: "/logo-ultima-risa.png",
    logoWidth: 700,
    logoHeight: 219,
    url: "https://ultimarisa.es",
    imgClass: "h-14 md:h-16",
  },
  {
    id: "hubexpert",
    name: "HubExpert",
    // TODO: Basam debe confirmar esta etiqueta.
    label: "Biblioteca de prompts de IA",
    logo: "/logo-hubexpert-marca.png",
    logoWidth: 700,
    logoHeight: 490,
    url: "https://hubexpert.org",
    imgClass: "h-20 md:h-24",
  },
];

// TODO: Basam debe confirmar "equipo técnico" y "tiempo récord".
const REASONS = [
  {
    title: "Precio de fundador",
    desc: "Tarifas especiales para los primeros clientes antes de escalar precios.",
  },
  {
    title: "Acceso directo",
    desc: "Hablas directamente con Basam y el equipo técnico, sin intermediarios.",
  },
  {
    title: "Arranque en ~2 semanas",
    desc: "Primera versión funcionando en tiempo récord. El plazo puede variar según el proyecto.",
  },
];

function ClientLogo({ c, index }: { c: (typeof CLIENTS)[number]; index: number }) {
  const tilt = useTiltHover();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={tilt.style}
      className="group w-full sm:w-[30%] [transform-style:preserve-3d]"
    >
      <a
        href={c.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${c.name}: ${c.label}`}
        className="flex flex-col items-center gap-3 p-4 text-center"
      >
        <span className="flex h-28 md:h-32 items-center justify-center">
          <Image
            src={c.logo}
            alt={c.name}
            width={c.logoWidth}
            height={c.logoHeight}
            className={`${c.imgClass} w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
          />
        </span>
        <span className="text-sm font-medium text-black/55">{c.label}</span>
      </a>
    </motion.div>
  );
}

function ReasonCard({ r, index }: { r: (typeof REASONS)[number]; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-2xl border border-black/10 bg-black/[0.02] p-6"
    >
      <span className="text-xs font-bold text-black/30 tracking-widest">0{index + 1}</span>
      <p className="mt-2 text-lg font-bold text-black mb-2">{r.title}</p>
      <p className="text-sm text-black/55 leading-relaxed">{r.desc}</p>
    </motion.li>
  );
}

export default function Testimonials() {
  return (
    <section id="clientes" className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-2xl mb-8">
          <p className="text-sm font-semibold tracking-wide text-black/50 mb-3">CLIENTES</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance text-black">
            Con quién hemos trabajado.
          </h2>
        </div>

        <div className="mx-auto flex max-w-4xl flex-wrap items-start justify-center gap-6">
          {CLIENTS.map((c, i) => (
            <ClientLogo key={c.id} c={c} index={i} />
          ))}
        </div>

        <h3 className="mt-14 mb-6 max-w-2xl text-xl md:text-2xl font-bold text-balance text-black">
          Somos un equipo nuevo. Esto es lo que sí te podemos prometer.
        </h3>
        <ul className="grid md:grid-cols-3 gap-4">
          {REASONS.map((r, i) => (
            <ReasonCard key={r.title} r={r} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
