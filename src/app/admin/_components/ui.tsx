import type { ReactNode } from "react";

export const field =
  "w-full rounded-lg border border-white/15 bg-black px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/40";
export const primary =
  "shrink-0 rounded-lg bg-white hover:bg-white/85 disabled:opacity-60 text-black text-sm font-semibold px-4 py-2 transition-colors";
export const secondary =
  "shrink-0 rounded-lg border border-white/20 hover:border-white/50 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 transition-colors";
export const panel = "rounded-xl border border-white/10 bg-white/[0.03]";

export function PageTitle({ title, hint, children }: { title: string; hint?: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-white">{title}</h1>
        {hint && <p className="mt-1 text-sm text-white/45">{hint}</p>}
      </div>
      {children}
    </div>
  );
}

export function Stat({ label, value, note }: { label: string; value: ReactNode; note?: string }) {
  return (
    <div className={`${panel} p-4`}>
      <p className="text-xs text-white/45">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-white">{value}</p>
      {note && <p className="mt-1 text-xs text-white/35">{note}</p>}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-lg font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

export const Empty = ({ children }: { children: ReactNode }) => (
  <p className="text-sm text-white/35">{children}</p>
);

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-white/55">{children}</span>
);

export function Options({ entries }: { entries: [string, string][] }) {
  return entries.map(([value, label]) => (
    <option key={value} value={value}>
      {label}
    </option>
  ));
}
