import type { Metadata } from "next";
import Link from "next/link";
import Legal, { Titular } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Aviso legal y términos de uso",
  description: "Quién está detrás de ceronix.es y las condiciones para usar esta web.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegal() {
  return (
    <Legal title="Aviso legal y términos de uso">
      <h2>1. Quién está detrás de esta web</h2>
      <Titular />

      <h2>2. Para qué sirve</h2>
      <p>
        En ceronix.es explicamos nuestros servicios: webs, reservas, automatización y redes con IA para negocios. Puedes
        visitarla gratis y sin registrarte. Al usarla aceptas estas condiciones.
      </p>

      <h2>3. La información no es un contrato</h2>
      <p>
        Lo que lees aquí es informativo. Cada servicio se contrata aparte, con una propuesta por escrito que indica qué
        incluye, el precio, los impuestos, los plazos y cómo terminarlo. Si algo de esta web no coincide con tu contrato,
        vale lo que diga el contrato.
      </p>
      <p>
        Los plazos que aparecen son orientativos. No prometemos ventas, número de reservas, alcance en redes ni puestos
        en Google o en las respuestas de las IA.
      </p>

      <h2>4. Ejemplos, simulaciones y planes</h2>
      <p>
        Algunas partes de la web son simulaciones, con negocios, conversaciones e importes de ejemplo. Lo que lleva la
        etiqueta «Próximamente» todavía no se puede contratar. El{" "}
        <Link href="/ceronix-2030">plan hasta 2030</Link> recoge objetivos, que pueden cambiar.
      </p>

      <h2>5. Uso correcto</h2>
      <p>Te pedimos que no uses la web para:</p>
      <ul>
        <li>hacer algo ilegal o que perjudique a otras personas;</li>
        <li>intentar entrar en zonas privadas, dañarla o saturarla;</li>
        <li>enviarnos mensajes falsos, publicidad masiva o programas dañinos.</li>
      </ul>

      <h2>6. Textos, diseño y marcas</h2>
      <p>
        Los textos, el diseño, el código propio y la marca Ceronix pertenecen a su titular o se usan con permiso o
        licencia. Puedes compartir enlaces y citar fragmentos indicando de dónde vienen. Para copiar o usar el resto,
        pídenos permiso. Los nombres y logotipos de otras empresas son de sus dueños.
      </p>

      <h2>7. Enlaces a otras webs</h2>
      <p>
        Enlazamos a servicios como WhatsApp, Calendly o redes sociales. No controlamos esas webs y cada una tiene sus
        propias condiciones. Si ves un enlace que no funciona o no es adecuado, avísanos.
      </p>

      <h2>8. Responsabilidad</h2>
      <p>
        Cuidamos que la web funcione y que la información sea correcta, pero puede haber errores o cortes. Los
        corregiremos cuando los conozcamos. Nada de lo que pone aquí quita los derechos que la ley te reconoce ni la
        responsabilidad que la ley no permite limitar.
      </p>

      <h2>9. Privacidad y cookies</h2>
      <p>
        Puedes leer cómo tratamos tus datos en la <Link href="/privacidad">política de privacidad</Link> y en la{" "}
        <Link href="/cookies">página de cookies</Link>.
      </p>

      <h2>10. Ley aplicable</h2>
      <p>
        Se aplica la ley española. Si hay un problema, escríbenos primero a{" "}
        <a href="mailto:info@ceronix.es">info@ceronix.es</a> e intentaremos resolverlo. Si no lo conseguimos, decidirán
        los juzgados que correspondan por ley. Si eres consumidor, conservas tu derecho a acudir a los de tu domicilio.
      </p>
    </Legal>
  );
}
