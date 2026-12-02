import type { Metadata } from "next";
import { productos } from "@/lib/productos";
import { construirProductosJsonLd, construirBreadcrumbJsonLd } from "@/lib/schema";
import ProductoCardStandalone from "@/components/ProductoCardStandalone";
import ProductosRelacionados from "@/components/ProductosRelacionados";

const producto = productos.find((p) => p.id === "ventilador-giratorio")!;
const URL_PAGINA = "https://www.skycool.com.mx/productos/ventilador-giratorio";
const TITULO = "Ventilador giratorio industrial — renta o venta | SkyCool";
const DESCRIPCION =
  "Ventilador giratorio AY-920B: el más compacto y portátil de SkyCool. Renta para eventos pequeños o enfriamiento puntual, o compra para oficinas y talleres chicos. Desde $650/día.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: {
    canonical: URL_PAGINA,
  },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: URL_PAGINA,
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

const jsonLd = construirProductosJsonLd([producto], URL_PAGINA);
const breadcrumbJsonLd = construirBreadcrumbJsonLd([
  { nombre: "Inicio", url: "https://www.skycool.com.mx/" },
  { nombre: "Catálogo", url: "https://www.skycool.com.mx/#catalogo" },
  { nombre: producto.nombre, url: URL_PAGINA },
]);

export default function VentiladorGiratorioPage() {
  return (
    <main className="bg-[var(--color-cream)]">
      <div className="relative mx-auto max-w-4xl px-4 pb-24 pt-16 sm:pb-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />

        <a href="/#catalogo" className="text-sm font-medium text-[var(--color-navy)] underline">
          ← Volver al catálogo
        </a>

        <h1 className="mt-4 font-heading text-3xl font-medium text-[var(--color-navy)] md:text-4xl">
          Ventilador giratorio — compacto, portátil y para espacios pequeños
        </h1>

        <p className="mt-4 text-[var(--color-ink-soft)]">
          El más ligero y compacto de la línea SkyCool: solo 29 kg, frente a los 60 kg del
          ventilador de piso. Ideal para espacios chicos o para enfriamiento puntual dentro de un
          área más grande. Oscila para cubrir más superficie sin ocupar tanto espacio.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-[var(--color-line)] bg-[var(--color-cream-deep)] p-5">
            <h2 className="font-heading text-lg font-medium text-[var(--color-navy)]">
              Rentas si...
            </h2>
            <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
              Es para un evento pequeño o para enfriar una zona específica dentro de un espacio
              más grande. Incluye entrega, instalación en sitio y recolección al terminar.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--color-line)] bg-[var(--color-cream-deep)] p-5">
            <h2 className="font-heading text-lg font-medium text-[var(--color-navy)]">
              Compras si...
            </h2>
            <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
              Necesitas ventilación permanente en una oficina o taller chico que no requiere un
              equipo grande. Incluye garantía de 3 años.
            </p>
          </div>
        </div>

        <div className="mt-10 max-w-sm">
          <ProductoCardStandalone producto={producto} />
        </div>

        <ProductosRelacionados idActual="ventilador-giratorio" />
      </div>
    </main>
  );
}
