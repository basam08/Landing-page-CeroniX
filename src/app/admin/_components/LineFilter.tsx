"use client";

import { useTransition } from "react";
import { setLine } from "../_actions";
import { LINES } from "@/lib/business";

export default function LineFilter({ current }: { current: string | null }) {
  const [pending, start] = useTransition();

  return (
    <select
      aria-label="Línea de negocio"
      value={current ?? ""}
      disabled={pending}
      onChange={(e) => {
        const value = e.target.value;
        start(() => setLine(value));
      }}
      className="min-w-0 rounded-lg border border-white/15 bg-black px-3 py-1.5 text-sm text-white focus:outline-none focus:border-white/40"
    >
      <option value="">Todo el Ecosistema</option>
      {LINES.map((l) => (
        <option key={l.id} value={l.id}>
          {l.label}
        </option>
      ))}
    </select>
  );
}
