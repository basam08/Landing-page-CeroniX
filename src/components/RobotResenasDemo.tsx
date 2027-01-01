"use client";

import { useState } from "react";

const FINAL = "\n\nSi no quieres más mensajes, responde BAJA.";
const MENSAJES = [
  { id: "bien", boton: "Pedir su opinión", texto: "Hola, Marta. Gracias por tu visita. Si quieres contar cómo te ha ido, puedes dejar tu opinión en Google.", no: "" },
  { id: "regalo", boton: "Ofrecer un descuento", texto: "Hola, Marta. Déjanos una reseña y te llevas un 10 % de descuento.", no: "Google prohíbe ofrecer algo a cambio de una reseña." },
  { id: "estrellas", boton: "Pedir 5 estrellas", texto: "Hola, Marta. ¿Nos pones 5 estrellas en Google?", no: "No puedes pedir que la reseña sea buena. Pide solo su opinión." },
  { id: "contentos", boton: "Solo a los contentos", texto: "Hola, Marta. Si te ha gustado, déjanos una reseña en Google.", no: "Hay que pedírsela a todos los clientes, no solo a quien está contento." },
];

const RESPUESTAS = [
  "Marta, sentimos leer esto. Queremos entender qué ha pasado. Escríbenos en privado y lo miramos contigo.",
  "Gracias por avisar, Marta. No es lo que queremos que pase aquí. Escríbenos en privado para que podamos revisarlo.",
  "Gracias por tu opinión, Marta. Queremos saber qué podríamos mejorar. Si te apetece contárnoslo, escríbenos en privado.",
  "Muchas gracias por contarlo, Marta. Aquí estamos para lo que necesites.",
  "Gracias, Marta. Nos alegra leer esto. Se lo pasamos al equipo.",
];

export default function RobotResenasDemo() {
  const [id, setId] = useState("bien");
  const [estrellas, setEstrellas] = useState(4);
  const [aprobada, setAprobada] = useState(false);
  const m = MENSAJES.find((x) => x.id === id) ?? MENSAJES[0];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="flex flex-col rounded-3xl bg-black p-5 text-white sm:p-8">
        <h3 className="mb-4 text-xl font-bold">Prueba a saltarte las normas</h3>
        <div className="flex flex-wrap gap-2">
          {MENSAJES.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === id}
              onClick={() => setId(x.id)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${x.id === id ? "border-white bg-white text-black" : "border-white/30 text-white/80 hover:border-white"}`}
            >
              {x.boton}
            </button>
          ))}
        </div>
        <p className="mt-6 whitespace-pre-line rounded-2xl rounded-bl-md bg-white/10 p-4 leading-relaxed">{m.texto + FINAL}</p>
        <p aria-live="polite" className="mt-auto pt-6 font-semibold">
          {m.no ? `No sale. ${m.no}` : "Sale en tu horario. A la misma persona no se le vuelve a escribir hasta pasados 180 días (puedes cambiarlo, nunca menos de 30)."}
        </p>
      </div>

      <div className="flex flex-col rounded-3xl border border-black/10 p-5 sm:p-8">
        <h3 className="mb-4 text-xl font-bold text-black">Marta ha dejado una reseña</h3>
        <div className="flex gap-1" role="group" aria-label="Estrellas de la reseña">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`${n} de 5 estrellas`}
              aria-pressed={n === estrellas}
              onClick={() => {
                setEstrellas(n);
                setAprobada(false);
              }}
              className={`px-1 text-4xl leading-none transition-colors ${n <= estrellas ? "text-black" : "text-black/20 hover:text-black/40"}`}
            >
              ★
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-6 rounded-2xl bg-neutral-100 p-4 leading-relaxed text-black/80">
          {RESPUESTAS[estrellas - 1]}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
          <button
            type="button"
            onClick={() => setAprobada(!aprobada)}
            className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/80"
          >
            {aprobada ? "Quitar aprobación" : "Aprobar respuesta"}
          </button>
          <p className="text-sm text-black/60">{aprobada ? "Lista para que la pegues en Google." : "Nada se publica sin tu visto bueno."}</p>
        </div>
      </div>
    </div>
  );
}
