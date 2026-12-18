"use client";

import { useRef, useState, type FormEvent } from "react";
import { DEMO_CHAT, VER_BORRADORES } from "@/lib/flags";
import Borrador from "./Borrador";
import Reveal from "./Reveal";

type Msg = { role: "user" | "assistant"; content: string };

const MAX_TURNOS = 8; // igual que DEMO_CHAT_MAX_VISITA por defecto
const SUGERENCIAS = ["¿Qué horario tenéis?", "Quiero cortarme el pelo esta semana", "¿Hacéis mechas?"];

export default function DemoChat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const lista = useRef<HTMLDivElement>(null);

  if (!DEMO_CHAT && !VER_BORRADORES) return null;

  const usados = msgs.filter((m) => m.role === "user").length;
  const agotado = usados >= MAX_TURNOS;

  async function enviar(contenido: string) {
    const limpio = contenido.trim().slice(0, 500);
    if (!limpio || cargando || agotado) return;
    const nuevos: Msg[] = [...msgs, { role: "user", content: limpio }];
    setMsgs(nuevos);
    setTexto("");
    setAviso(null);
    setCargando(true);
    try {
      const res = await fetch("/api/demo-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nuevos }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (res.ok && data.reply) {
        setMsgs([...nuevos, { role: "assistant", content: data.reply }]);
      } else {
        setMsgs(msgs); // se quita el mensaje que no tuvo respuesta
        setAviso(data.error ?? "La demo no está disponible ahora.");
      }
    } catch {
      setMsgs(msgs);
      setAviso("No hay conexión. Inténtalo de nuevo.");
    } finally {
      setCargando(false);
      requestAnimationFrame(() => lista.current?.scrollTo({ top: lista.current.scrollHeight, behavior: "smooth" }));
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void enviar(texto);
  }

  return (
    <section id="demo" className="scroll-mt-24 bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          {!DEMO_CHAT && <Borrador>chat apagado (NEXT_PUBLIC_DEMO_CHAT)</Borrador>}
          <p className="mb-3 text-sm font-semibold tracking-wide text-black/50">PRUÉBALO TÚ</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black md:text-5xl">
            Habla con el asistente de una peluquería de ejemplo.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-black/60">
            Pregúntale por horarios o servicios y pídele una cita. Es una prueba: la cita no se guarda y no hace falta
            que des ningún dato personal.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex h-[30rem] flex-col overflow-hidden rounded-3xl border border-black/10 bg-black text-white shadow-2xl shadow-black/20">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-semibold">Salón Aurora</p>
                <p className="text-xs text-white/50">Asistente de citas</p>
              </div>
              <span className="rounded-full border border-white/25 px-2.5 py-1 text-xs font-semibold text-white/70">Ejemplo</span>
            </div>

            <div ref={lista} className="flex-1 space-y-3 overflow-y-auto px-5 py-4" aria-live="polite">
              {msgs.length === 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-white/55">Prueba con:</p>
                  {SUGERENCIAS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void enviar(s)}
                      className="block rounded-full border border-white/20 px-4 py-2 text-left text-sm text-white/80 transition-colors hover:bg-white/10"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {msgs.map((m, i) => (
                <p
                  key={i}
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user" ? "ml-auto rounded-br-md bg-white text-black" : "rounded-bl-md bg-white/10 text-white"
                  }`}
                >
                  {m.content}
                </p>
              ))}
              {cargando && <p className="text-sm text-white/50">Escribiendo…</p>}
              {aviso && <p className="text-sm text-amber-300">{aviso}</p>}
              {agotado && <p className="text-sm text-white/55">Has usado todos los mensajes de esta prueba.</p>}
            </div>

            <form onSubmit={onSubmit} className="flex gap-2 border-t border-white/10 p-3">
              <label htmlFor="demo-chat-input" className="sr-only">
                Escribe tu mensaje
              </label>
              <input
                id="demo-chat-input"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                maxLength={500}
                disabled={cargando || agotado}
                placeholder="Escribe tu pregunta…"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <button
                type="submit"
                disabled={cargando || agotado || !texto.trim()}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-opacity disabled:opacity-40"
              >
                Enviar
              </button>
            </form>
          </div>
          <p className="mt-3 text-center text-xs text-black/45">
            Negocio de ejemplo. Respuestas generadas con IA; pueden equivocarse.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
