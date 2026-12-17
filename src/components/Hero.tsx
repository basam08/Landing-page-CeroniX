"use client";

const TITLE = "¿Tu negocio te da la vida o te la está quitando?".split(" ");

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-white pt-24 pb-24">
      <div className="relative z-20 mx-auto max-w-5xl px-6 lg:px-10 text-center">
        <p className="text-sm md:text-base font-semibold tracking-wide text-black/50 mb-6 animate-fade-up">
          AI GROWTH AGENCY
        </p>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight leading-[1.08] text-balance text-black">
          {TITLE.map((word, i) => (
            <span key={i}>
              <span className="word-in" style={{ animationDelay: `${0.15 + i * 0.09}s` }}>
                {word}
              </span>{" "}
              {word === "vida" && <br className="hidden lg:block" />}
            </span>
          ))}
        </h1>
        <p
          className="mx-auto mt-6 max-w-3xl text-lg md:text-2xl text-black/60 font-medium text-balance animate-fade-up"
          style={{ animationDelay: "1.1s" }}
        >
          Automatizamos tus citas, respuestas por WhatsApp y vídeos para redes en
          2 semanas, para que dejes de perder tiempo en tareas manuales.
        </p>
        <p className="mt-3 text-xs text-black/45 animate-fade-up" style={{ animationDelay: "1.25s" }}>
          El plazo puede variar según el proyecto.
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "1.4s" }}
        >
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-full bg-black hover:bg-black/80 px-7 py-3.5 text-base font-semibold text-white transition-colors"
          >
            Cuéntanos tu caso
          </a>
          <a
            href="#sistema-de-crecimiento"
            className="inline-flex items-center justify-center rounded-full border border-black/20 hover:border-black px-7 py-3.5 text-base font-semibold text-black transition-colors"
          >
            Ver cómo funciona
          </a>
        </div>
      </div>
    </section>
  );
}
