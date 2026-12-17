"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { moveLead } from "./actions";
import { STAGE_LABEL, STAGES } from "@/lib/business";

export type Card = {
  id: number;
  title: string;
  stage: string;
  sector: string;
  budget: string | null;
  whatsapp: string | null;
};

// Se arrastra con el ratón; en el móvil se mueve con el desplegable
export default function Kanban({ cards }: { cards: Card[] }) {
  const [pending, start] = useTransition();
  const [over, setOver] = useState<string | null>(null);

  const move = (id: number, stage: string) => start(() => moveLead(id, stage));

  return (
    <div className={`flex gap-3 overflow-x-auto pb-4 ${pending ? "opacity-60" : ""}`}>
      {STAGES.map((stage) => {
        const items = cards.filter((c) => c.stage === stage);
        return (
          <div
            key={stage}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(stage);
            }}
            onDragLeave={() => setOver(null)}
            onDrop={(e) => {
              e.preventDefault();
              setOver(null);
              const id = Number(e.dataTransfer.getData("text/plain"));
              if (cards.some((c) => c.id === id && c.stage !== stage)) move(id, stage);
            }}
            className={`w-60 shrink-0 rounded-xl border p-2 ${
              over === stage ? "border-white/40 bg-white/[0.06]" : "border-white/10 bg-white/[0.02]"
            }`}
          >
            <h2 className="mb-2 flex justify-between gap-2 px-1 text-xs font-semibold text-white/60">
              <span>{STAGE_LABEL[stage]}</span>
              <span className="text-white/35">{items.length}</span>
            </h2>
            <ul className="min-h-16 space-y-2">
              {items.map((c) => (
                <li
                  key={c.id}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData("text/plain", String(c.id))}
                  className="cursor-grab rounded-lg border border-white/10 bg-black p-3"
                >
                  <Link href={`/admin/crm/${c.id}`} className="block break-words text-sm font-semibold hover:underline">
                    {c.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-white/45">
                    {c.sector}
                    {c.budget && ` · ${c.budget}`}
                  </p>
                  {c.whatsapp && (
                    <a
                      href={c.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs text-white/60 underline hover:text-white"
                    >
                      WhatsApp
                    </a>
                  )}
                  <select
                    aria-label={`Fase de ${c.title}`}
                    value={c.stage}
                    onChange={(e) => move(c.id, e.target.value)}
                    className="mt-2 w-full rounded-md border border-white/15 bg-black px-2 py-1 text-xs text-white/70"
                  >
                    {STAGES.map((s) => (
                      <option key={s} value={s}>
                        {STAGE_LABEL[s]}
                      </option>
                    ))}
                  </select>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
