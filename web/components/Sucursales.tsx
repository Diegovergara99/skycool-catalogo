import { sucursales } from "@/lib/sucursales";
import { construirSucursalesJsonLd } from "@/lib/schema";
import SectionEyebrow from "./SectionEyebrow";

export default function Sucursales() {
  const jsonLd = construirSucursalesJsonLd(sucursales);

  return (
    <section id="sucursales" className="bg-[var(--color-cream)] py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionEyebrow>Ubicaciones</SectionEyebrow>
        <h2 className="mt-3 font-heading text-3xl font-medium text-[var(--color-navy)]">
          Puntos de venta
        </h2>
        <p className="mt-2 text-[var(--color-ink-soft)]">
          Visítanos en cualquiera de nuestras sucursales.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sucursales.map((s) => (
            <address
              key={s.id}
              className="flex gap-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-cream-deep)] p-5 not-italic transition hover:-translate-y-1"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-navy)]"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
              <div>
                <h3 className="font-heading text-lg font-medium text-[var(--color-navy)]">
                  {s.ciudad}, {s.estado}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{s.direccion}</p>
              </div>
            </address>
          ))}
        </div>
      </div>
    </section>
  );
}
