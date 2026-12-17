"use client";

import { useTransition } from "react";
import { moveLead } from "./actions";
import { STAGE_LABEL, STAGES } from "@/lib/business";
import { field } from "../../_components/ui";

export default function StageSelect({ id, stage }: { id: number; stage: string }) {
  const [pending, start] = useTransition();
  return (
    <select
      aria-label="Fase"
      value={stage}
      disabled={pending}
      onChange={(e) => {
        const value = e.target.value;
        start(() => moveLead(id, value));
      }}
      className={`${field} !w-auto`}
    >
      {STAGES.map((s) => (
        <option key={s} value={s}>
          {STAGE_LABEL[s]}
        </option>
      ))}
    </select>
  );
}
