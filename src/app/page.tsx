import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ContrastRings from "@/components/ContrastRings";
import GrowthOverview from "@/components/GrowthOverview";
import System from "@/components/System";
import Hardware from "@/components/Hardware";
import Sellos from "@/components/Sellos";
import Visibilidad from "@/components/Visibilidad";
import GoogleMaps from "@/components/GoogleMaps";
import Guarantee from "@/components/Guarantee";
import DemoChat from "@/components/DemoChat";
import Confianza from "@/components/Confianza";
import Sectors from "@/components/Sectors";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Vision from "@/components/Vision";
import Projects from "@/components/Projects";
import Robots from "@/components/Robots";
import MotionProvider from "@/components/MotionProvider";
import Faq from "@/components/Faq";
import LocalCompleto from "@/components/LocalCompleto";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionProvider>
      <Nav />
      <main>
        <Hero />
        <ContrastRings
          eyebrow="EL NÚCLEO CERONIX"
          heading="Un sistema de crecimiento. Tres capas."
          text="Cada anillo representa una capa del sistema: Web Hub, Motor de Crecimiento y Arranque en 2 semanas. Cada una se apoya en las otras dos."
        />
        <GrowthOverview />
        <DemoChat />
        <System />
        <Hardware />
        <Sellos />
        <Visibilidad />
        <GoogleMaps />
        <Guarantee />
        <Sectors />
        <Robots />
        <Projects />
        <Testimonials />
        <Confianza />
        <Founder />
        <Vision />
        <Faq />
        <LocalCompleto />
        <FinalCta />
      </main>
      <Footer />
    </MotionProvider>
  );
}
