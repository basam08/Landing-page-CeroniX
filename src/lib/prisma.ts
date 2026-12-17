import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const guardado = globalThis as unknown as { prisma?: PrismaClient };

// La conexión se crea en la primera consulta, no al importar el archivo: así la
// web compila aunque el entorno no tenga DATABASE_URL.
export function db(): PrismaClient {
  if (!guardado.prisma) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("Falta la variable de entorno DATABASE_URL.");
    }
    guardado.prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  }
  return guardado.prisma;
}
