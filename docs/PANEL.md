# Panel interno (`/admin`)

Un solo usuario. Base de datos PostgreSQL (Neon) con Prisma.

## Probarlo sin tocar la base real

```bash
npm run dev:local
```

Arranca una base de prueba en este ordenador (carpeta `.local-db/`), crea las tablas y un
usuario de prueba, y abre la web en `http://localhost:3200/admin`. La contraseña sale en
la consola. No envía correos ni toca Google. Para pararlo: `Ctrl+C`.

## Ponerlo en producción

El orden importa. Hazlo **antes** de pasar esta rama a `main`.

1. En Neon, crea una rama de la base como copia de seguridad.
2. Con `.env.local` apuntando a la base real: `npm run db:produccion` y escribe `APLICAR`.
   Solo añade tablas y columnas; las tareas y finanzas de antes se conservan.
3. Comprueba en Vercel que Production tiene `DATABASE_URL` y `AUTH_SECRET`.
4. Pasa la rama a `main`.

Tu usuario y contraseña de antes siguen valiendo. `/panel-ceronix` redirige a `/admin`.
Si necesitas crear o cambiar el usuario: `npm run db:admin`.

## Vistas previas de Vercel

Compilan sin variables. Para que el panel funcione en una vista previa hay que poner
`DATABASE_URL` (de una rama de pruebas de Neon, no la real) y `AUTH_SECRET` en el entorno
*Preview*.

## Google Tasks

Solo Google **Tasks** (no Cloud Tasks). Permiso: `https://www.googleapis.com/auth/tasks`.

1. En [console.cloud.google.com](https://console.cloud.google.com) crea un proyecto y activa
   **Google Tasks API**.
2. Configura la pantalla de consentimiento (tipo *External*) y **publícala** (*In production*).
   En modo *Testing* Google caduca la conexión a los 7 días.
3. Crea un cliente OAuth de tipo **App de escritorio**.
4. Pon `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` en `.env.local`.
5. `npm run google:token` y acepta. Guarda solo `GOOGLE_REFRESH_TOKEN` en `.env.local`.
6. Copia las tres variables a Vercel (Production).

Cada línea de negocio va a su propia lista. Al crear o completar una tarea en el panel se
envía a Google. El botón **Sincronizar** marca como hechas las completadas en Google (no las
desmarca) y envía las que faltaban. Google guarda el día, no la hora.

## Pendiente

- **Política de privacidad:** el formulario guarda emails y mensajes en el CRM. Hace falta la
  página antes de publicar.
- **Piezas publicadas:** el dato llegará con Marketing y Contenidos (Fase 2B).
- **Fase 2B:** OKRs, producto, marketing y sistemas.
