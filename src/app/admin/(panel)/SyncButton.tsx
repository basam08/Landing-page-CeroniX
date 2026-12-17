"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { secondary } from "../_components/ui";

export default function SyncButton({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function sync() {
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/sync-tasks", { method: "POST" });
      const data = await res.json();
      setMessage(
        res.ok ? `Listo: ${data.completed} completadas y ${data.sent} enviadas.` : (data.error ?? "No se pudo sincronizar.")
      );
      if (res.ok) router.refresh();
    } catch {
      setMessage("No se pudo sincronizar.");
    }
    setBusy(false);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={sync} disabled={busy || !configured} className={secondary}>
        {busy ? "Sincronizando..." : "Sincronizar con Google Tasks"}
      </button>
      <p role="status" className="text-xs text-white/45">
        {configured ? message : "Google Tasks sin conectar (ver docs/PANEL.md)."}
      </p>
    </div>
  );
}
