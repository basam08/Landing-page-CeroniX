import { NextResponse } from "next/server";
import { auth } from "@/auth";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin/login" || req.auth) return;

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/admin/login", req.nextUrl.origin));
});

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
