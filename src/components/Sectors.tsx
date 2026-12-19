"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTiltHover } from "@/hooks/useTiltHover";
import Reveal from "./Reveal";

const SECTORS = [
  {
    id: "b2b",
    title: "B2B / Consultoría",
    subtitle: "Filtro corporativo + demostración automática",
    desc: "El Filtro Cotizador asegura que solo califiques leads corporativos. El autoservicio de agendas permite que CFOs se reserven demostraciones sin email. Cada demanda está cualificada antes de tocarla.",
    metric: "Solo hablas con leads ya cualificados",
    cta: "Ver casos de consultoría",
    image: "/sectores/b2b.jpg",
  },
  {
    id: "local",
    title: "Servicios Locales",
    subtitle: "Citas automáticas 24/7",
    desc: "Clínicas, gimnasios y centros de servicios: sin recepcionista. Tus clientes se reservan en tu calendario real desde la web. El sistema gestiona las reservas. Tú solo atiende. Crecimiento sin contratar.",
    metric: "Agenda llena sin recepcionista",
    cta: "Implementación para locales",
    image: "/sectores/local.jpg",
  },
  {
    id: "realestate",
    title: "Real Estate",
    subtitle: "Calificación de inversores automática",
    desc: "El Filtro Cotizador cualifica inversores por presupuesto real. Los interesados se reservan visitas automáticamente. Gestión de múltiples propiedades desde un solo panel. Cierres más rápidos, menos ruido.",
    metric: "Menos tiempo cualificando, más cerrando",
    cta: "Solución para real estate",
    image: "/sectores/realestate.jpg",
  },
  {
    id: "empresarios",
    title: "Empresarios",
    subtitle: "Automatización y redes para tu marca personal",
    desc: "Centraliza tu agenda, cualifica a quien te contacta y deja que el sistema filtre antes de que pierdas tiempo en reuniones que no van a ningún lado. Tu marca personal, trabajando sola.",
    metric: "Menos tiempo filtrando, más tiempo cerrando",
    cta: "Solución para empresarios",
    image: "/sectores/empresarios.jpg",
  },
  {
    id: "infoproductos",
    title: "Infoproductos",
    subtitle: "Embudos que venden mientras duermes",
    desc: "Automatiza la captación de leads, el seguimiento post-lanzamiento y la atención a compradores de tus cursos o productos digitales, sin perseguir a nadie manualmente.",
    metric: "Un embudo que trabaja 24/7 por ti",
    cta: "Solución para infoproductos",
    image: "/sectores/infoproductos.jpg",
  },
];

function SectorCard({ s, index }: { s: (typeof SECTORS)[number]; index: number }) {
  const tilt = useTiltHover();

  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.15, ease: [0.2, 0.7, 0.2, 1] }}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={tilt.style}
      className="group relative min-h-[440px] flex rounded-3xl overflow-hidden border border-black/10 [transform-style:preserve-3d]"
    >
      <Image
        src={s.image}
        alt={s.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover grayscale transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30 group-hover:from-black group-hover:via-black/80 transition-colors duration-300" />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.4)" }}
      />

      <div className="relative w-full flex flex-col justify-end p-8">
        <p className="text-xs font-bold tracking-widest text-white/70 mb-2">
          {s.title.toUpperCase()}
        </p>
        <h3 className="text-2xl font-bold mb-3 leading-snug text-white">{s.subtitle}</h3>
        <p className="text-sm text-white/65 leading-relaxed mb-5 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 transition-all duration-300">
          {s.desc}
        </p>
        <p className="text-lg font-bold text-white mb-4">{s.metric}</p>
        <a
          href="#contacto"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-white/70 transition-colors w-fit"
        >
          {s.cta}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </motion.div>
  );
}

// B1: sector principal. Sin foto (no hay una con derechos): una agenda dibujada que se llena.
const SLOTS = ["10:00", "11:30", "13:00", "16:30", "18:00", "19:30"];

function FeaturedSector() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className="mb-6 grid overflow-hidden rounded-3xl bg-black text-white lg:grid-cols-2"
    >
      <div className="flex flex-col justify-end p-8 md:p-10">
        <p className="mb-4 w-fit rounded-full border border-white/30 px-3 py-1 text-xs font-bold tracking-widest text-white/80">
          SECTOR PRINCIPAL
        </p>
        <p className="mb-2 text-xs font-bold tracking-widest text-white/60">PELUQUERÍAS Y BELLEZA</p>
        <h3 className="mb-3 text-3xl font-bold leading-snug">Reservas online en tu agenda real</h3>
        <p className="mb-5 max-w-lg text-sm leading-relaxed text-white/65">
          Tus clientas reservan desde la web o por WhatsApp a cualquier hora, y la cita entra en tu calendario. Tú te
          dedicas a atender.
        </p>
        <p className="mb-5 text-lg font-bold">Menos tiempo al teléfono, más tiempo con tus clientas</p>
        <Link href="/peluquerias-madrid" className="inline-flex w-fit items-center gap-2 text-sm font-semibold hover:text-white/70">
          Ver qué incluye para mi salón
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
      <div className="relative p-8 md:p-10" aria-hidden="true">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="mb-4 text-xs font-bold tracking-widest text-white/50">AGENDA · HOY</p>
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.35, delayChildren: 0.4 } } }}
            className="space-y-2.5"
          >
            {SLOTS.map((t, i) => (
              <li key={t} className="flex items-center gap-4">
                <span className="w-12 text-sm tabular-nums text-white/45">{t}</span>
                <span className="relative h-9 flex-1 overflow-hidden rounded-lg border border-dashed border-white/15">
                  <motion.span
                    variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1 } }}
                    transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                    style={{ originX: 0 }}
                    className={`absolute inset-0 flex items-center px-3 text-xs font-semibold ${i % 3 === 1 ? "bg-white/15 text-white/70" : "bg-white text-black"}`}
                  >
                    {i % 3 === 1 ? "Reservada por WhatsApp" : "Reservada desde la web"}
                  </motion.span>
                </span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function Sectors() {
  return (
    <section id="sectores" className="relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-16">
          <p className="text-sm font-semibold tracking-wide text-black/50 mb-3">
            ADAPTACIÓN POR SECTOR
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance text-black">
            El mismo sistema. Distinta cualificación.
          </h2>
        </Reveal>

        <FeaturedSector />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECTORS.map((s, i) => (
            <SectorCard key={s.id} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
