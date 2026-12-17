import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/lib/prisma";
import { allowAttempt, clearAttempts, clientIp } from "@/lib/rate-limit";

export class TooManyAttempts extends CredentialsSignin {
  code = "too_many_attempts";
}

// Se compara contra este hash cuando el email no existe, para tardar lo mismo
const DUMMY_HASH = "$2b$12$rbA8UqwvQASfWicim2S1UekCdoXShXoZozdiBKkh6CbYmUiDokm1y";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      // El límite de intentos vive aquí para que también cubra /api/auth/callback
      authorize: async (credentials, request) => {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        const ip = clientIp(request.headers);
        if (!(await allowAttempt(ip))) throw new TooManyAttempts();

        const user = await db().adminUser.findUnique({ where: { email } });
        const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
        if (!user || !valid) return null;

        await clearAttempts(ip);
        return { id: String(user.id), email: user.email };
      },
    }),
  ],
  pages: {
    signIn: "/admin/login",
  },
  session: { strategy: "jwt" },
  trustHost: true,
});
