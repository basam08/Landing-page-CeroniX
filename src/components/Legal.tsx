import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "./Footer";
import MotionProvider from "./MotionProvider";
import Nav from "./Nav";

// NIF y domicilio no se escriben aquí: el repositorio es público. Se ponen en Vercel
// (LEGAL_NIF y LEGAL_DOMICILIO) y aparecen solos al volver a desplegar.
const NIF = process.env.LEGAL_NIF?.trim();
const DOMICILIO = process.env.LEGAL_DOMICILIO?.trim();

export function Titular() {
  return (
    <ul>
      <li>
        <strong>Titular:</strong> Basam El Sbeiai, fundador de Ceronix
      </li>
      <li>
        <strong>Nombre comercial:</strong> Ceronix
      </li>
      {NIF && (
        <li>
          <strong>NIF:</strong> {NIF}
        </li>
      )}
      {DOMICILIO && (
        <li>
          <strong>Domicilio:</strong> {DOMICILIO}
        </li>
      )}
      <li>
        <strong>Correo:</strong> <a href="mailto:info@ceronix.es">info@ceronix.es</a>
      </li>
      <li>
        <strong>Teléfono y WhatsApp:</strong> +34 633 77 22 81
      </li>
    </ul>
  );
}

const PAGES = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/aviso-legal", label: "Aviso legal y términos" },
  { href: "/cookies", label: "Cookies" },
];

export default function Legal({ title, fecha = "19 de diciembre de 2026", children }: { title: string; fecha?: string; children: ReactNode }) {
  return (
    <MotionProvider>
      <Nav />
      <main className="bg-white pt-32 pb-32 md:pt-40">
        <article
          className="mx-auto max-w-3xl px-6 leading-relaxed text-black/70
            [&_a]:text-black [&_a]:underline [&_a]:underline-offset-4
            [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-black
            [&_li]:mb-2 [&_p]:mb-4 [&_strong]:text-black
            [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5"
        >
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-balance text-black md:text-5xl">{title}</h1>
          <p className="text-sm text-black/55">Última actualización: {fecha}</p>
          {children}
          <nav aria-label="Textos legales" className="mt-16 flex flex-wrap gap-x-6 gap-y-3 border-t border-black/10 pt-6 text-sm">
            {PAGES.map((p) => (
              <Link key={p.href} href={p.href}>
                {p.label}
              </Link>
            ))}
          </nav>
        </article>
      </main>
      <Footer />
    </MotionProvider>
  );
}
