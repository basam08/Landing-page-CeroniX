import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { googleTasksConfigured, syncGoogleTasksStatus } from "@/lib/google-tasks";

export async function POST() {
  if (!(await auth())?.user) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  if (!googleTasksConfigured()) {
    return NextResponse.json({ error: "Google Tasks todavía no está conectado." }, { status: 503 });
  }

  try {
    return NextResponse.json(await syncGoogleTasksStatus());
  } catch (error) {
    console.error("Google Tasks: fallo al sincronizar", (error as Error).message);
    return NextResponse.json({ error: "Google no respondió. Revisa las credenciales." }, { status: 502 });
  }
}
