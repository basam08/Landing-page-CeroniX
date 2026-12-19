import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Inter va dentro del proyecto (licencia en fonts/LICENSE-Inter.txt). Pedirla a
// Google al compilar hacía fallar el despliegue.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const SITE_URL = "https://ceronix.es";
const TITLE = "Ceronix · Web, automatización y redes con IA para tu negocio";
const DESCRIPTION =
  "Sistema de crecimiento para negocios: web con reservas, automatización y redes sociales con vídeo editado con IA. Hablamos y lo ves funcionando.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Ceronix",
  },
  description: DESCRIPTION,
  keywords: [
    "automatización B2B",
    "sistema CRM",
    "software ventas",
    "automatización empresarial",
    "marketing automation",
    "Sistema de Crecimiento",
    "redes sociales con IA",
    "Ceronix",
    "agencia de automatización",
    "IA para ventas",
    "generación de leads B2B",
  ],
  authors: [{ name: "Ceronix" }],
  creator: "Ceronix",
  publisher: "Ceronix",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/logo-ceronix.png",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Ceronix",
    images: [
      {
        url: "/logo-ceronix.png",
        width: 512,
        height: 512,
        alt: "Ceronix",
      },
    ],
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/logo-ceronix.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Ceronix",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-ceronix.png`,
  description: DESCRIPTION,
  foundingDate: "2026-07-10",
  areaServed: { "@type": "Country", name: "España" },
  founder: {
    "@type": "Person",
    name: "Basam El Sbeiai",
    jobTitle: "Fundador y CEO",
    image: `${SITE_URL}/basam-el-sbeiai-ceo.png`,
  },
  sameAs: [
    "https://www.linkedin.com/company/ceronix/about/",
    "https://www.instagram.com/ceron.ix/",
    "https://www.tiktok.com/@ceron.ix",
    "https://www.youtube.com/@Ceron-iX",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "info@ceronix.es",
    telephone: "+34-633-77-22-81",
    contactType: "sales",
    areaServed: "ES",
    availableLanguage: ["Spanish"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
