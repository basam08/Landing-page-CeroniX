import type { Metadata } from "next";
import Link from "next/link";
import Legal, { Titular } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Condiciones de venta de los asistentes",
  description: "Qué compras, cuánto cuesta, cómo te das de baja y cómo pides una devolución.",
  robots: { index: false, follow: false },
};

// Al empezar a vender: revisión de un profesional, quitar el aviso y el noindex.
export default function Condiciones() {
  return (
    <Legal title="Condiciones de venta de los asistentes" fecha="23 de diciembre de 2026">
      <p className="mt-6 rounded-2xl bg-amber-100 p-5 text-black">
        <strong>Los asistentes todavía no están a la venta.</strong> Estas condiciones pueden cambiar antes de que lo estén.
      </p>

      <h2>1. Quién vende</h2>
      <Titular />

      <h2>2. Qué compras</h2>
      <ul>
        <li><strong>Asistente de empleo:</strong> ordena las ofertas que añades, avisa de posibles estafas y prepara borradores de carta y CV. No se apunta a ofertas por ti.</li>
        <li><strong>Asistente de reseñas de Google:</strong> prepara mensajes para pedir opinión y borradores de respuesta. Los envías y publicas tú.</li>
      </ul>
      <p>Funcionan en un ordenador con Windows 10 u 11 de 64 bits. No garantizan un trabajo, un número de reseñas ni una nota.</p>

      <h2>3. Precio y pago</h2>
      <ul>
        <li><strong>Asistente de empleo:</strong> 29 €, un solo pago.</li>
        <li><strong>Asistente de reseñas:</strong> 29 € al mes y 99 € de instalación una sola vez. El primer pago es de 128 €. Después se cobran 29 € cada mes hasta que te des de baja.</li>
      </ul>
      <p>Los precios incluyen los impuestos que correspondan. Pagas en la página de Stripe y nosotros no vemos el número de tu tarjeta. Si cambiamos el precio mensual, te avisaremos antes para que puedas darte de baja.</p>

      <h2>4. Cómo lo recibes</h2>
      <p>Te mandamos el programa al confirmar el pago, en un plazo máximo de 3 días. La instalación del asistente de reseñas es completa: te ayudamos a distancia hasta que funcione correctamente en tu ordenador.</p>

      <h2>5. Darte de baja</h2>
      <p>Puedes dar de baja el asistente de reseñas cuando quieras escribiendo a <a href="mailto:info@ceronix.es?subject=Baja%20del%20asistente%20de%20rese%C3%B1as">info@ceronix.es</a>. No hay permanencia ni penalización. No se cobran más meses y conservas tus datos.</p>

      <h2>6. Devoluciones</h2>
      <ul>
        <li><strong>Si compras como particular:</strong> tienes 14 días naturales para echarte atrás sin dar explicaciones.</li>
        <li><strong>Si compras para tu negocio:</strong> tienes 7 días naturales.</li>
      </ul>
      <p>En los dos casos cuentan desde la compra y te devolvemos todo lo pagado, también la instalación. Escríbenos a <a href="mailto:info@ceronix.es?subject=Quiero%20devolver%20mi%20compra">info@ceronix.es</a> con el correo de compra y di que quieres devolverla. Te devolvemos el dinero por el mismo medio de pago en un máximo de 14 días.</p>

      <h2>7. Si algo falla</h2>
      <p>Escríbenos y lo corregiremos. Si eres consumidor, tienes la garantía legal de los contenidos y servicios digitales. Nada de lo que pone aquí reduce los derechos que te da la ley.</p>

      <h2>8. Uso correcto</h2>
      <ul>
        <li>La licencia permite usarlo en un máximo de 2 ordenadores tuyos o de tu negocio. No puedes revenderla ni compartir el programa.</li>
        <li>Con el asistente de reseñas, escribe solo a clientes que te hayan dado permiso y respeta sus bajas.</li>
        <li>No ofrezcas nada a cambio de una reseña. Las normas de Google lo prohíben.</li>
      </ul>

      <h2>9. Tus datos</h2>
      <p>Lo que escribes en los asistentes se guarda en tu ordenador y Ceronix no lo recibe. En el asistente de reseñas, tu negocio es el responsable de los datos de sus clientes. Los datos de la compra se tratan según la <Link href="/privacidad">política de privacidad</Link>.</p>

      <h2>10. Ley aplicable</h2>
      <p>Se aplica la ley española. Si eres consumidor, puedes acudir a los juzgados de tu domicilio.</p>
    </Legal>
  );
}
