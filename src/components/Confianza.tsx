import { CASOS, CERTIFICACIONES, VIDEOS_TESTIMONIO, type CasoEstudio } from "@/data/confianza";
import { BLOQUE_SEGURIDAD, VER_BORRADORES } from "@/lib/flags";
import Borrador from "./Borrador";
import Reveal from "./Reveal";

// Casos de estudio, seguridad y RGPD, certificaciones y vídeos. Cada parte se ve
// solo cuando tiene datos reales (o su interruptor está encendido).

const VACIO: CasoEstudio = {
  negocio: "Nombre del negocio",
  implementado: "Qué se implementó",
  periodo: "Periodo medido",
  piloto: true,
  metricas: {},
  autorizado: false,
};

function Metrica({ valor, texto }: { valor?: number; texto: string }) {
  return (
    <div>
      <p className="text-2xl font-extrabold text-black">{valor ?? "—"}</p>
      <p className="text-xs text-black/50">{texto}</p>
    </div>
  );
}

function TarjetaCaso({ c, ejemplo }: { c: CasoEstudio; ejemplo?: boolean }) {
  return (
    <div className={`rounded-3xl border p-7 ${ejemplo ? "border-dashed border-black/25" : "border-black/10"}`}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {ejemplo && <span className="rounded-full bg-black/5 px-2.5 py-1 text-xs font-bold text-black/60">Ejemplo · campos vacíos</span>}
        {c.piloto && <span className="rounded-full border border-black/20 px-2.5 py-1 text-xs font-bold text-black/70">Piloto</span>}
        <span className="text-xs text-black/45">{c.periodo}</span>
      </div>
      <h3 className="text-xl font-bold text-black">{c.negocio}</h3>
      <p className="mt-2 text-sm text-black/60">{c.implementado}</p>
      <div className="mt-6 grid grid-cols-3 gap-4 border-t border-black/10 pt-5">
        <Metrica valor={c.metricas.horasAhorradas} texto="horas ahorradas al mes" />
        <Metrica valor={c.metricas.mensajesRespondidos} texto="mensajes respondidos" />
        <Metrica valor={c.metricas.citasGestionadas} texto="citas gestionadas" />
      </div>
    </div>
  );
}

function Hueco({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-amber-100 px-1.5 font-semibold text-amber-900">[RELLENAR: {children}]</span>;
}

export default function Confianza() {
  const casos = CASOS.filter((c) => c.autorizado);
  const certs = CERTIFICACIONES.filter((c) => c.nombre && c.urlVerificacion);
  const videos = VIDEOS_TESTIMONIO.filter((v) => v.autorizacionPorEscrito);
  const verCasos = casos.length > 0 || VER_BORRADORES;
  const verSeguridad = BLOQUE_SEGURIDAD || VER_BORRADORES;
  const verVideos = videos.length > 0 || VER_BORRADORES;

  if (!verCasos && !verSeguridad && certs.length === 0 && !verVideos) return null;

  return (
    <section id="confianza" className="scroll-mt-24 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl space-y-24 px-6 lg:px-10">
        {verCasos && (
          <div>
            <Reveal className="mb-10 max-w-2xl">
              {casos.length === 0 && <Borrador>casos de estudio sin datos</Borrador>}
              <p className="mb-3 text-sm font-semibold tracking-wide text-black/50">CASOS DE ESTUDIO</p>
              <h2 className="text-4xl font-extrabold tracking-tight text-black md:text-5xl">Lo que hemos implementado.</h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {casos.length > 0 ? casos.map((c) => <TarjetaCaso key={c.negocio} c={c} />) : <TarjetaCaso c={VACIO} ejemplo />}
            </div>
          </div>
        )}

        {verVideos && (
          <div>
            {videos.length === 0 && <Borrador>hueco para testimonios en vídeo, solo con autorización por escrito</Borrador>}
            {videos.length === 0 ? (
              <div className="flex aspect-video max-w-xl items-center justify-center rounded-3xl border border-dashed border-black/25 text-sm text-black/45">
                Testimonio en vídeo
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {videos.map((v) => (
                  <video key={v.url} src={v.url} controls preload="metadata" className="w-full rounded-3xl" aria-label={`Testimonio de ${v.negocio}`} />
                ))}
              </div>
            )}
          </div>
        )}

        {verSeguridad && (
          <div className="max-w-3xl text-black/70 leading-relaxed">
            {!BLOQUE_SEGURIDAD && <Borrador>[REVISAR CON GESTOR O ABOGADO]</Borrador>}
            <p className="mb-3 text-sm font-semibold tracking-wide text-black/50">SEGURIDAD, CONTRATOS Y RGPD</p>
            <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-black md:text-4xl">Cómo tratamos los datos de tu negocio.</h2>
            <ul className="space-y-3">
              <li><strong>Qué datos tratamos:</strong> <Hueco>tipos de datos de tus clientes que pasan por el sistema</Hueco></li>
              <li><strong>Dónde se alojan:</strong> <Hueco>región y proveedor de cada servicio</Hueco></li>
              <li>
                <strong>Proveedores que intervienen:</strong> según el proyecto, por ejemplo Vercel (web), Neon (base de
                datos), Meta (WhatsApp) o Anthropic (IA). <Hueco>lista final por cliente</Hueco>
              </li>
              <li><strong>Contrato de encargado de tratamiento:</strong> <Hueco>cuándo y cómo se firma</Hueco></li>
              <li><strong>Cómo ejercer tus derechos:</strong> <Hueco>email y plazo de respuesta</Hueco></li>
            </ul>
          </div>
        )}

        {certs.length > 0 && (
          <div>
            <p className="mb-6 text-sm font-semibold tracking-wide text-black/50">CERTIFICACIONES</p>
            <ul className="flex flex-wrap gap-4">
              {certs.map((c) => (
                <li key={c.nombre}>
                  <a href={c.urlVerificacion} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-black/10 px-5 py-4 hover:border-black/30">
                    <p className="font-bold text-black">{c.nombre}</p>
                    <p className="text-xs text-black/50">{c.emisor} · verificar</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
