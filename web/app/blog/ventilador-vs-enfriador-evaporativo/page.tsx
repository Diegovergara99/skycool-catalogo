import type { Metadata } from "next";
import Link from "next/link";
import { obtenerEntradaBlog } from "@/lib/blog";
import { sucursales, listaCiudades } from "@/lib/sucursales";
import { construirArticuloJsonLd, construirBreadcrumbJsonLd } from "@/lib/schema";

const entrada = obtenerEntradaBlog("ventilador-vs-enfriador-evaporativo")!;
const URL_PAGINA = "https://www.skycool.com.mx/blog/ventilador-vs-enfriador-evaporativo";

export const metadata: Metadata = {
  title: `${entrada.titulo} | SkyCool`,
  description: entrada.descripcion,
  alternates: { canonical: URL_PAGINA },
  openGraph: {
    title: entrada.titulo,
    description: entrada.descripcion,
    url: URL_PAGINA,
    siteName: "SkyCool",
    locale: "es_MX",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: entrada.titulo,
    description: entrada.descripcion,
  },
};

const jsonLd = construirArticuloJsonLd(entrada, URL_PAGINA);
const breadcrumbJsonLd = construirBreadcrumbJsonLd([
  { nombre: "Inicio", url: "https://www.skycool.com.mx/" },
  { nombre: "Blog", url: "https://www.skycool.com.mx/blog" },
  { nombre: entrada.titulo, url: URL_PAGINA },
]);

export default function VentiladorVsEnfriadorEvaporativoPage() {
  return (
    <main className="bg-[var(--color-cream)]">
      <div className="relative mx-auto max-w-3xl px-4 pb-24 pt-16 sm:pb-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

        <Link href="/blog" className="text-sm font-medium text-[var(--color-navy)] underline">
          ← Volver al blog
        </Link>

        <h1 className="mt-4 font-heading text-3xl font-medium text-[var(--color-navy)] md:text-4xl">
          {entrada.titulo}
        </h1>
        <p className="mt-2 text-sm text-[var(--color-ink-soft)]">Publicado el 14 de septiembre de 2026</p>

        <p className="mt-6 text-[var(--color-ink-soft)]">
          Es una confusión común: un ventilador y un enfriador evaporativo no hacen lo mismo. Uno
          mueve aire, el otro lo enfría de verdad. Elegir el equivocado significa gastar en algo
          que no resuelve tu problema de calor.
        </p>

        <h2 className="mt-10 font-heading text-xl font-medium text-[var(--color-navy)]">
          Cómo funciona un ventilador industrial
        </h2>
        <p className="mt-2 text-[var(--color-ink-soft)]">
          Un ventilador (de piso, giratorio o de techo) mueve grandes volúmenes de aire de un
          punto a otro. Esto genera una sensación de frescor real sobre la piel —el aire en
          movimiento acelera la evaporación del sudor— pero no cambia la temperatura del ambiente.
          En un cuarto a 35°C, un ventilador se siente mejor, pero el termómetro sigue marcando
          35°C.
        </p>

        <h2 className="mt-10 font-heading text-xl font-medium text-[var(--color-navy)]">
          Cómo funciona un enfriador evaporativo
        </h2>
        <p className="mt-2 text-[var(--color-ink-soft)]">
          El enfriador evaporativo (modelo AY-D18) usa agua —consume 20 L/hr— que se evapora al
          pasar el aire a través de él, bajando la temperatura real del aire que sale, no solo la
          sensación térmica. Cubre 150 m² de enfriamiento efectivo. Como todo sistema evaporativo,
          funciona mejor en climas calurosos y secos: entre más húmedo esté el ambiente, menos
          margen tiene el agua para evaporarse y menos baja la temperatura.
        </p>

        <h2 className="mt-10 font-heading text-xl font-medium text-[var(--color-navy)]">Comparación</h2>
        <div className="mt-3 overflow-x-auto rounded-lg border border-[var(--color-line)] bg-[var(--color-cream-deep)] p-4">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="bg-[var(--color-navy)] text-left text-xs text-[var(--color-cream)]">
                <th className="p-2">Criterio</th>
                <th className="p-2">Ventilador</th>
                <th className="p-2">Enfriador evaporativo</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--color-line)]">
                <td className="p-2 font-medium text-[var(--color-navy)]">¿Baja la temperatura real?</td>
                <td className="p-2 text-[var(--color-ink-soft)]">No, solo sensación de frescor</td>
                <td className="p-2 text-[var(--color-ink-soft)]">Sí, de verdad</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="p-2 font-medium text-[var(--color-navy)]">Cobertura</td>
                <td className="p-2 text-[var(--color-ink-soft)]">400–500 m² (ventilador de piso)</td>
                <td className="p-2 text-[var(--color-ink-soft)]">150 m²</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="p-2 font-medium text-[var(--color-navy)]">Usa agua</td>
                <td className="p-2 text-[var(--color-ink-soft)]">No</td>
                <td className="p-2 text-[var(--color-ink-soft)]">Sí, 20 L/hr</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="p-2 font-medium text-[var(--color-navy)]">Mejor clima para usarlo</td>
                <td className="p-2 text-[var(--color-ink-soft)]">Cualquiera</td>
                <td className="p-2 text-[var(--color-ink-soft)]">Caluroso y seco</td>
              </tr>
              <tr>
                <td className="p-2 font-medium text-[var(--color-navy)]">Precio (renta/día)</td>
                <td className="p-2 text-[var(--color-ink-soft)]">Desde $650</td>
                <td className="p-2 text-[var(--color-ink-soft)]">$1,250</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="mt-10 font-heading text-xl font-medium text-[var(--color-navy)]">¿Cuál elegir?</h2>
        <p className="mt-2 text-[var(--color-ink-soft)]">
          Si solo necesitas circular el aire de un espacio —una bodega, un taller, un evento en un
          clima templado— un ventilador es más barato y cubre más superficie. Si el problema es
          calor extremo y necesitas bajar la temperatura de verdad —un evento al aire libre en
          pleno verano, un invernadero, una bodega con mucho calor generado por maquinaria— el
          enfriador evaporativo es el que resuelve el problema, siempre que el clima sea seco.
        </p>

        <div className="mt-10 rounded-lg border border-[var(--color-line)] bg-[var(--color-cream-deep)] p-5">
          <p className="text-[var(--color-ink-soft)]">
            Cotiza el equipo que necesites por WhatsApp — tenemos cobertura en {listaCiudades()} (
            {sucursales.length} sucursales).
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/productos/enfriador-evaporativo"
              className="inline-flex items-center rounded-md border border-[var(--color-navy)] bg-[var(--color-navy)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cream)] transition hover:bg-transparent hover:text-[var(--color-navy)]"
            >
              Ver enfriador evaporativo
            </Link>
            <Link
              href="/productos/ventilador-de-piso"
              className="inline-flex items-center rounded-md border border-[var(--color-line)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] transition hover:border-[var(--color-navy)]"
            >
              Ver ventilador de piso
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
