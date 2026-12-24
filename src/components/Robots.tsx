import Link from "next/link";
import { PAGO_EMPLEO, PAGO_RESENAS, PRECIO_EMPLEO, PRECIO_RESENAS } from "@/lib/pagos";
import Reveal from "./Reveal";
import RobotGrafico from "./RobotGrafico";

const ROBOTS = [
  {
    href: "/robots#empleo",
    quien: "empleo" as const,
    ...PRECIO_EMPLEO,
    pronto: !PAGO_EMPLEO,
    para: "Para quien busca trabajo",
    nombre: "Asistente de empleo",
    texto: "Ordena las ofertas según lo que sabes hacer, te avisa de las que huelen a estafa y te prepara la carta y el CV.",
    clase: "bg-neutral-100 text-black",
    suave: "text-black/60",
  },
  {
    href: "/robots#resenas",
    quien: "resenas" as const,
    ...PRECIO_RESENAS,
    pronto: !PAGO_RESENAS,
    para: "Para negocios con clientes",
    nombre: "Asistente de reseñas de Google",
    texto: "Pide su opinión a cada cliente después de la visita y te propone cómo contestar en Google.",
    clase: "bg-black text-white",
    suave: "text-white/65",
  },
];

export default function Robots() {
  return (
    <section id="robots" className="scroll-mt-24 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-12 max-w-3xl">
          <h2 className="text-4xl font-extrabold tracking-tight text-balance text-black md:text-5xl">Robots que preparan el trabajo. Tú decides.</h2>
          <p className="mt-5 text-lg leading-relaxed text-black/60">Dos programas nuestros que usas por tu cuenta. Puedes probar un ejemplo y descargar su guía gratis.</p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {ROBOTS.map((r, i) => (
            <Reveal key={r.href} delay={i * 0.1}>
              <Link href={r.href} className={`group flex h-full flex-col overflow-hidden rounded-3xl p-8 pb-0 md:p-10 md:pb-0 ${r.clase}`}>
                <span className={`text-sm font-semibold ${r.suave}`}>{r.para}</span>
                <h3 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{r.nombre}</h3>
                <p className={`mt-4 max-w-md leading-relaxed ${r.suave}`}>{r.texto}</p>
                <p className="mt-6 text-3xl font-extrabold tracking-tight">
                  {r.precio}
                  {r.pronto && <span className="ml-3 inline-block rounded-full border border-current px-3 py-1 align-middle text-sm font-semibold tracking-normal">Pronto</span>}
                </p>
                <p className={`mt-1 text-sm ${r.suave}`}>{r.detalle}</p>
                <span className="mt-6 font-bold underline-offset-4 group-hover:underline">Probar el ejemplo</span>
                <RobotGrafico quien={r.quien} className="-mx-8 mt-auto h-80 md:-mx-10 md:h-[26rem]" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
