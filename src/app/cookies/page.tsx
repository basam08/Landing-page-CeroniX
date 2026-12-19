import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "La web pública de Ceronix no usa cookies de publicidad ni de análisis. Aquí te explicamos las pocas que existen.",
  alternates: { canonical: "/cookies" },
};

// Comprobado en el navegador el 19-12-2026. Si se añade análisis, publicidad o vídeos de terceros,
// hay que cambiar esta página y pedir permiso ANTES de cargarlos.
export default function Cookies() {
  return (
    <Legal title="Política de cookies">
      <p>
        <strong>En las páginas públicas de ceronix.es no guardamos cookies.</strong> No usamos cookies de publicidad ni
        de análisis. Por eso no te sale un cartel pidiendo que las aceptes.
      </p>

      <h2>Qué es una cookie</h2>
      <p>Es un archivo pequeño que una web guarda en tu navegador para recordar algo, como que has iniciado sesión.</p>

      <h2>Las únicas que usamos</h2>
      <p>
        Solo aparecen en el acceso a nuestro panel privado, que es para el equipo de Ceronix. Son técnicas: sin ellas no
        se puede entrar con seguridad.
      </p>
      <ul>
        <li>
          <strong className="break-all">__Host-authjs.csrf-token:</strong> evita que otra web envíe el formulario de
          acceso en tu nombre. Dura hasta cerrar el navegador.
        </li>
        <li>
          <strong className="break-all">__Secure-authjs.callback-url:</strong> recuerda a qué página volver tras entrar.
          Dura hasta cerrar el navegador.
        </li>
        <li>
          <strong className="break-all">__Secure-authjs.session-token:</strong> mantiene la sesión iniciada. Dura 30 días
          como máximo.
        </li>
      </ul>

      <h2>Otras webs</h2>
      <p>
        Si pulsas un enlace a WhatsApp, Calendly o una red social, sales de nuestra web y ellos pueden usar sus propias
        cookies. Mira sus políticas.
      </p>

      <h2>Cómo borrarlas</h2>
      <p>
        Puedes ver, bloquear y borrar cookies en los ajustes de tu navegador, normalmente en el apartado de privacidad.
      </p>

      <h2>Si esto cambia</h2>
      <p>
        Si algún día añadimos cookies que necesiten tu permiso, te lo pediremos antes de usarlas y actualizaremos esta
        página. Más información en la <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </Legal>
  );
}
