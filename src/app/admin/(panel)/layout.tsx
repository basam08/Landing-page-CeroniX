import type { ReactNode } from "react";
import { currentLine, requireAdmin } from "@/lib/session";
import { logout } from "../_actions";
import LineFilter from "../_components/LineFilter";
import Nav from "../_components/Nav";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  const line = await currentLine();

  return (
    <div className="lg:flex">
      <aside className="border-b border-white/10 px-3 py-3 lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:py-6">
        <p className="mb-3 px-3 text-sm font-extrabold tracking-tight lg:mb-6">CERONIX</p>
        <Nav />
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 lg:px-8">
          <LineFilter current={line} />
          <form action={logout}>
            <button type="submit" className="whitespace-nowrap text-sm text-white/50 transition-colors hover:text-white">
              Cerrar sesión
            </button>
          </form>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
