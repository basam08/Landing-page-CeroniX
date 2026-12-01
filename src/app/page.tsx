import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ContrastRings from "@/components/ContrastRings";
import GrowthOverview from "@/components/GrowthOverview";
import GrowthBreakdown from "@/components/GrowthBreakdown";
import AdditionalServices from "@/components/AdditionalServices";
import SocialAI from "@/components/SocialAI";
import Metrics from "@/components/Metrics";
import Sectors from "@/components/Sectors";
import ConnectSection from "@/components/ConnectSection";
import Projects from "@/components/Projects";
import TrustBand from "@/components/TrustBand";
import Testimonials from "@/components/Testimonials";
import WhyNow from "@/components/WhyNow";
import Founder from "@/components/Founder";
import Vision from "@/components/Vision";
import PerformanceMatrix from "@/components/PerformanceMatrix";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ContrastRings
          eyebrow="EL NÚCLEO CERONIX"
          heading="Un sistema de crecimiento. Tres capas."
          text="Cada anillo representa una capa del sistema: Web Hub, Motor de Crecimiento y Arranque en 2 semanas. Cada una se apoya en las otras dos."
        />
        <GrowthOverview />
        <GrowthBreakdown />
        <AdditionalServices />
        <SocialAI />
        <Metrics />
        <Sectors />
        <ConnectSection />
        <Projects />
        <TrustBand />
        <Testimonials />
        <WhyNow />
        <Founder />
        <Vision />
        <ContrastRings
          eyebrow="EL RESULTADO"
          heading="De la fricción al equilibrio."
          text="Pasas de hacerlo todo a mano a tener un sistema que trabaja contigo: tu web, tu atención al cliente y tus redes, conectados."
          reverse
        />
        <PerformanceMatrix />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
