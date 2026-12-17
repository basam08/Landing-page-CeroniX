"use server";

import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { signIn, TooManyAttempts } from "@/auth";

export async function loginAction(
  _prevState: string | undefined,
  formData: FormData
): Promise<string | undefined> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  if (!email || !password) return "Introduce email y contraseña.";

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch (err) {
    if (err instanceof TooManyAttempts) {
      return "Demasiados intentos. Espera unos minutos antes de volver a intentarlo.";
    }
    if (err instanceof AuthError) return "Email o contraseña incorrectos.";
    throw err;
  }

  redirect("/admin");
}
