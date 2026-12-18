// Datos de confianza. Todo empieza vacío: solo se rellena con datos reales que
// Basam aporte y que el cliente haya autorizado. Nada se inventa.

export type CasoEstudio = {
  negocio: string;
  implementado: string;
  periodo: string; // por ejemplo «enero–marzo 2027»
  piloto: boolean; // si viene de una prueba piloto, se muestra la etiqueta «Piloto»
  metricas: {
    horasAhorradas?: number; // al mes
    mensajesRespondidos?: number;
    citasGestionadas?: number;
  };
  autorizado: boolean; // autorización del cliente para publicarlo
};

export type Certificacion = {
  nombre: string; // nombre exacto del certificado
  emisor: string;
  urlVerificacion: string;
};

export type VideoTestimonio = {
  negocio: string;
  url: string;
  autorizacionPorEscrito: boolean;
};

export const CASOS: CasoEstudio[] = [];

// Solo cuando la certificación sea real, con su enlace de verificación. Sin logos ajenos.
export const CERTIFICACIONES: Certificacion[] = [];

// Solo con autorización por escrito del dueño del negocio.
export const VIDEOS_TESTIMONIO: VideoTestimonio[] = [];
