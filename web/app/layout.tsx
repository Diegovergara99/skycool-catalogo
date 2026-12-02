import type { Metadata } from "next";
import Script from "next/script";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CarritoProvider } from "@/lib/carrito-context";
import { sucursales } from "@/lib/sucursales";
import { construirScriptGtag } from "@/lib/analytics";
import { construirOrganizacionJsonLd } from "@/lib/schema";
import Header from "@/components/Header";
import Carrito from "@/components/Carrito";
import Footer from "@/components/Footer";
import BotonWhatsapp from "@/components/BotonWhatsapp";
import BotonInstagram from "@/components/BotonInstagram";
import BarraCtaMovil from "@/components/BarraCtaMovil";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

// Título y descripción recortados a los límites seguros de un buscador
// (~60 y ~155-160 caracteres) para que Google no los corte a mitad de
// palabra en los resultados — antes tenían 70 y 200 caracteres. La lista
// completa de ciudades sigue disponible en el Hero, Nosotros y Sucursales;
// aquí solo se usa el conteo (dinámico, no un número fijo) para no repetir
// el bug ya corregido antes de una lista de ciudades desactualizada.
const TITULO = "Renta de ventiladores industriales en Guadalajara | SkyCool";
const DESCRIPCION = `Renta y venta de ventiladores industriales, extractores y enfriadores evaporativos, con entrega e instalación en ${sucursales.length} ciudades de México.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.skycool.com.mx"),
  title: TITULO,
  description: DESCRIPCION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "/",
    siteName: "SkyCool",
    images: ["/imagenes/ventilador-giratorio.jpg"],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRIPCION,
    images: ["/imagenes/ventilador-giratorio.jpg"],
  },
};

const ORGANIZACION_JSON_LD = construirOrganizacionJsonLd();

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZACION_JSON_LD) }}
        />
        {GA_MEASUREMENT_ID && (
          <>
            <link rel="preconnect" href="https://www.googletagmanager.com" />
            <link rel="preconnect" href="https://www.google-analytics.com" />
          </>
        )}
        {GA_MEASUREMENT_ID && (
          // strategy="lazyOnload": Google Analytics no necesita competir por
          // el hilo principal mientras la página recién carga — una
          // auditoría de rendimiento (Lighthouse) midió que este script,
          // cargado como <script async> normal, le robaba ~2s al primer
          // pintado del texto principal (LCP) porque se ejecutaba justo
          // cuando React estaba hidratando. lazyOnload lo difiere hasta que
          // el navegador está inactivo, sin perder ningún dato de analítica.
          <>
            <Script
              id="gtag-src"
              strategy="lazyOnload"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="gtag-init"
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{ __html: construirScriptGtag(GA_MEASUREMENT_ID) }}
            />
          </>
        )}
        <CarritoProvider>
          <Header />
          <Carrito />
          {children}
          <Footer />
          <BotonWhatsapp />
          <BotonInstagram />
          <BarraCtaMovil />
        </CarritoProvider>
      </body>
    </html>
  );
}
