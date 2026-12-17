"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const GROUPS = [
  {
    title: "Panel de Dirección",
    links: [
      { href: "/admin", label: "Dirección General" },
      { href: "/admin/tareas", label: "Tareas" },
    ],
  },
  {
    title: "Comercial",
    links: [
      { href: "/admin/crm", label: "CRM" },
      { href: "/admin/crm/formularios", label: "Formularios" },
    ],
  },
  { title: "Operaciones", links: [{ href: "/admin/operaciones", label: "Clientes y arranques" }] },
  { title: "Finanzas", links: [{ href: "/admin/finanzas", label: "Ingresos y facturas" }] },
];

const HREFS = GROUPS.flatMap((g) => g.links.map((l) => l.href));

export default function Nav() {
  const path = usePathname();
  // Activo = el enlace más largo que coincide con la ruta
  const active = HREFS.filter((h) => path === h || (h !== "/admin" && path.startsWith(`${h}/`))).sort(
    (a, b) => b.length - a.length
  )[0];

  return (
    <nav aria-label="Panel" className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-5">
      {GROUPS.map((g) => (
        <div key={g.title} className="flex gap-1 lg:flex-col">
          <p className="hidden px-3 pb-1 text-[11px] font-semibold uppercase tracking-wide text-white/35 lg:block">
            {g.title}
          </p>
          {g.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "page" : undefined}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors ${
                active === l.href ? "bg-white/10 text-white" : "text-white/55 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
