import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Vision from "@/components/Vision";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Visión 2030 y Mentemprende",
  description: "La visión de Ceronix para 2030 y Mentemprende, la app para aprender a emprender.",
  alternates: { canonical: "/nosotros" },
};

export default function Nosotros() {
  return (
    <>
      <Nav />
      <main className="pt-16 md:pt-20">
        <h1 className="sr-only">Visión 2030 y Mentemprende</h1>
        <Vision />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
