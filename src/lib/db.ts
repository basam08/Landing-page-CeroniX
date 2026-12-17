import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let client: NeonQueryFunction<false, false> | null = null;

// La conexión se crea en la primera consulta, no al importar el archivo: así la
// web compila aunque el entorno (una vista previa de Vercel) no tenga DATABASE_URL.
export function sql(strings: TemplateStringsArray, ...values: unknown[]) {
  if (!client) {
    if (!process.env.DATABASE_URL) {
      throw new Error("Falta la variable de entorno DATABASE_URL (conexión a Neon).");
    }
    client = neon(process.env.DATABASE_URL);
  }
  return client(strings, ...values);
}
