import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false },
};

// Modo oscuro propio del panel
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-black text-white [color-scheme:dark]">{children}</div>;
}
