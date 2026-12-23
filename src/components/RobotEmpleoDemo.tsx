"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Ejemplo inventado. Los pesos son los del producto: 35 de los 100 puntos salen de las habilidades.
const HABILIDADES = ["Atención al cliente", "Caja", "Inglés", "Excel", "Carnet de conducir"];

const OFERTAS = [
  { id: "tienda", puesto: "Dependiente de tienda", empresa: "Zapatería Inventada", fijo: 62, pide: ["Atención al cliente", "Caja"], estafa: "" },
  { id: "hotel", puesto: "Recepcionista", empresa: "Hotel Imaginario", fijo: 56, pide: ["Atención al cliente", "Inglés", "Excel"], estafa: "" },
  { id: "reparto", puesto: "Repartidor", empresa: "Envíos Ficticios", fijo: 40, pide: ["Carnet de conducir"], estafa: "" },
  { id: "casa", puesto: "Gana dinero desde casa", empresa: "No dice la empresa", fijo: 15, pide: [], estafa: "Pide que pagues la formación. Una oferta seria no te cobra." },
];

function carta(o: (typeof OFERTAS)[number], mias: string[]) {
  const aporto = o.pide.filter((h) => mias.includes(h)).map((h) => h.toLowerCase());
  const lista = aporto.length > 1 ? `${aporto.slice(0, -1).join(", ")} ${aporto.at(-1)?.startsWith("i") ? "e" : "y"} ${aporto.at(-1)}` : aporto[0];
  return `Hola, equipo de ${o.empresa}:\n\nOs escribo por la oferta de ${o.puesto.toLowerCase()}.${lista ? ` De lo que pedís, puedo aportar ${lista}.` : ""}\n\nMe gustaría contaros más en una entrevista.\n\nUn saludo,\nLucía`;
}

export default function RobotEmpleoDemo() {
  const [mias, setMias] = useState<string[]>(["Atención al cliente"]);
  const [abierta, setAbierta] = useState("tienda");

  const lista = OFERTAS.map((o) => {
    const cumple = o.pide.filter((h) => mias.includes(h)).length;
    return { ...o, puntos: o.estafa ? o.fijo : o.fijo + Math.round((35 * cumple) / o.pide.length) };
  }).sort((a, b) => b.puntos - a.puntos);

  return (
    <div className="rounded-3xl border border-black/10 p-5 sm:p-8">
      <fieldset>
        <legend className="mb-3 font-bold text-black">¿Qué sabe hacer Lucía?</legend>
        <div className="flex flex-wrap gap-2">
          {HABILIDADES.map((h) => {
            const si = mias.includes(h);
            return (
              <button
                key={h}
                type="button"
                aria-pressed={si}
                onClick={() => setMias(si ? mias.filter((x) => x !== h) : [...mias, h])}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${si ? "border-black bg-black text-white" : "border-black/20 text-black/70 hover:border-black"}`}
              >
                {h}
              </button>
            );
          })}
        </div>
      </fieldset>

      <ul className="mt-7 space-y-3">
        {lista.map((o) => {
          const activa = abierta === o.id;
          return (
            <motion.li layout key={o.id} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }} className="overflow-hidden rounded-2xl bg-neutral-100">
              <button
                type="button"
                aria-expanded={activa}
                onClick={() => setAbierta(activa ? "" : o.id)}
                className="flex w-full items-center gap-4 p-4 text-left sm:gap-6 sm:px-6"
              >
                <span className="w-12 shrink-0 text-3xl font-extrabold tabular-nums tracking-tight text-black">{o.puntos}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-black">{o.puesto}</span>
                  <span className="block text-sm text-black/60">{o.empresa}</span>
                </span>
                {o.estafa && <span className="shrink-0 rounded-full bg-black px-3 py-1 text-xs font-bold text-white">Cuidado</span>}
              </button>
              {activa && (
                <div className="px-4 pb-5 sm:px-6">
                  {o.estafa ? (
                    <p className="text-black/70">{o.estafa}</p>
                  ) : (
                    <>
                      <p className="mb-3 text-sm text-black/60">Pide: {o.pide.map((h) => (mias.includes(h) ? `${h} ✓` : h)).join(", ")}</p>
                      <p className="whitespace-pre-line rounded-xl bg-white p-4 text-sm leading-relaxed text-black/80">{carta(o, mias)}</p>
                    </>
                  )}
                </div>
              )}
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-5 text-sm text-black/55">Persona, empresas y ofertas inventadas.</p>
    </div>
  );
}
