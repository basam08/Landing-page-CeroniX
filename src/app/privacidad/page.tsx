import type { Metadata } from "next";
import Legal, { Titular } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos recoge Ceronix, para qué los usa, cuánto tiempo los guarda y cómo puedes pedir que los borremos.",
  alternates: { canonical: "/privacidad" },
};

// Si cambia un proveedor, el formulario o se activa el chat de ejemplo, hay que actualizar esta página.
export default function Privacidad() {
  return (
    <Legal title="Política de privacidad" fecha="23 de diciembre de 2026">
      <p>
        En resumen: solo usamos los datos que nos das para contestarte y, si trabajamos juntos, para darte el servicio.
        No los vendemos ni te enviamos publicidad sin tu permiso.
      </p>

      <h2>1. Quién es el responsable de tus datos</h2>
      <Titular />

      <h2>2. Qué datos tratamos y para qué</h2>
      <ul>
        <li>
          <strong>Formulario de contacto:</strong> tu correo, tu sector y lo que escribas en el mensaje. Los usamos para
          responderte y preparar una propuesta si la pides.
        </li>
        <li>
          <strong>Correo, teléfono y WhatsApp:</strong> tus datos de contacto y la conversación, para atenderte.
        </li>
        <li>
          <strong>Reserva de una llamada en Calendly:</strong> los datos que rellenes allí, para apuntar la llamada y
          hacerla.
        </li>
        <li>
          <strong>Clientes:</strong> los datos necesarios para el contrato, el servicio, los cobros y las facturas.
        </li>
        <li>
          <strong>Compras:</strong> tu nombre, tu correo, lo que has comprado y el estado del pago, para cobrarte,
          entregártelo y atender bajas y devoluciones. La tarjeta la escribes en la página de Stripe y nosotros no vemos
          su número completo.
        </li>
        <li>
          <strong>Datos técnicos:</strong> nuestro proveedor de alojamiento trata datos como la dirección IP para
          enseñarte la web y protegerla. En el acceso a nuestro panel privado guardamos la IP de los intentos de
          entrada, por seguridad.
        </li>
      </ul>
      <p>
        El correo y el sector son obligatorios en el formulario: sin ellos no podemos contestarte bien. Por favor, no
        nos envíes datos de salud ni otros datos delicados por ahí.
      </p>

      <h2>3. Por qué podemos usarlos</h2>
      <ul>
        <li>
          <strong>Porque nos lo pides:</strong> responder a tu consulta o preparar una propuesta (artículo 6.1.b del
          RGPD).
        </li>
        <li>
          <strong>Por el contrato:</strong> si eres cliente, para darte el servicio (artículo 6.1.b).
        </li>
        <li>
          <strong>Porque la ley nos obliga:</strong> facturas y obligaciones fiscales (artículo 6.1.c).
        </li>
        <li>
          <strong>Por interés legítimo:</strong> mantener la web segura y contestar a personas que nos escriben en
          nombre de una empresa (artículo 6.1.f).
        </li>
        <li>
          <strong>Con tu permiso:</strong> si algún día te enviamos novedades. Podrás retirarlo cuando quieras (artículo
          6.1.a).
        </li>
      </ul>

      <h2>4. Cuánto tiempo los guardamos</h2>
      <ul>
        <li>
          <strong>Consultas:</strong> hasta 12 meses después del último mensaje, si no acabas siendo cliente.
        </li>
        <li>
          <strong>Clientes:</strong> mientras dure el servicio. Después, solo lo necesario durante los plazos legales;
          por ejemplo, 6 años para la documentación contable.
        </li>
      </ul>
      <p>Si nos pides que los borremos antes, lo haremos salvo que la ley nos obligue a conservarlos.</p>

      <h2>5. Quién más puede verlos</h2>
      <p>No vendemos tus datos. Usamos estos proveedores para poder trabajar:</p>
      <ul>
        <li>
          <strong>Vercel:</strong> alojamiento de la web.{" "}
          <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">
            Su política
          </a>
        </li>
        <li>
          <strong>Formspree:</strong> recibe y nos entrega los mensajes del formulario.{" "}
          <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">
            Su política
          </a>
        </li>
        <li>
          <strong>Calendly:</strong> reserva de llamadas.{" "}
          <a href="https://calendly.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">
            Su política
          </a>
        </li>
        <li>
          <strong>WhatsApp (Meta):</strong> si decides escribirnos por ahí.{" "}
          <a href="https://www.whatsapp.com/legal/privacy-policy-eea" target="_blank" rel="noopener noreferrer">
            Su política
          </a>
        </li>
        <li>
          <strong>Stripe:</strong> pagos de los asistentes.{" "}
          <a href="https://stripe.com/es/privacy" target="_blank" rel="noopener noreferrer">
            Su política
          </a>
        </li>
        <li>
          <strong>Neon (Databricks):</strong> base de datos de nuestro panel interno.{" "}
          <a href="https://neon.com/privacy-policy" target="_blank" rel="noopener noreferrer">
            Su política
          </a>
        </li>
        <li>
          <strong>Nuestro proveedor de correo electrónico</strong>, si nos escribes o te contestamos por correo.
        </li>
      </ul>
      <p>También podemos tener que entregarlos a una autoridad, como Hacienda o un juzgado, si la ley lo exige.</p>

      <h2>6. Datos fuera de Europa</h2>
      <p>
        Algunos de estos proveedores son de Estados Unidos y pueden tratar datos allí. Según su propia documentación,
        Vercel y Calendly usan el Marco de Privacidad de Datos UE-EE. UU. y las cláusulas contractuales tipo de la
        Comisión Europea, y Formspree usa esas cláusulas. Si quieres más detalles, escríbenos.
      </p>

      <h2>7. Tus derechos</h2>
      <p>
        Puedes pedirnos ver tus datos, corregirlos, borrarlos, limitar su uso, oponerte o llevártelos en un archivo. Si
        nos diste permiso para algo, puedes retirarlo. Escribe a <a href="mailto:info@ceronix.es">info@ceronix.es</a> y
        dinos qué necesitas. Es gratis y contestamos en un mes como máximo; si la petición es compleja, la ley permite
        ampliarlo y te avisaríamos.
      </p>
      <p>
        Si crees que no lo hemos hecho bien, puedes reclamar ante la{" "}
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
          Agencia Española de Protección de Datos
        </a>
        .
      </p>

      <h2>8. Decisiones automáticas y menores</h2>
      <p>
        No tomamos decisiones sobre ti de forma automática ni creamos perfiles con los datos de esta web. La web está
        pensada para negocios; si tienes menos de 14 años, no nos envíes tus datos.
      </p>

      <h2>9. Si eres cliente de uno de nuestros clientes</h2>
      <p>
        Cuando reservas en un negocio que usa un sistema hecho por Ceronix, el responsable de tus datos es ese negocio.
        Nosotros los tratamos siguiendo sus instrucciones. Lo mejor es que te dirijas a él; si nos escribes a nosotros,
        se lo haremos llegar.
      </p>

      <h2>10. Cambios</h2>
      <p>Si cambiamos algo, actualizaremos esta página y la fecha de arriba.</p>
    </Legal>
  );
}
