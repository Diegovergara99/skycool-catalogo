import { construirLinkWhatsappMensaje } from "@/lib/whatsapp";
import { sucursales } from "@/lib/sucursales";

const WHATSAPP_NUMERO = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "[TU WHATSAPP]";
const MENSAJE_HERO = "Hola, quiero cotizar equipo de SkyCool para mi evento o negocio.";

export default function Hero() {
  const linkWhatsapp = construirLinkWhatsappMensaje(WHATSAPP_NUMERO, MENSAJE_HERO);

  return (
    <section className="relative overflow-hidden border-b border-[var(--color-line)] bg-[var(--color-cream)] text-[var(--color-navy)]">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-24 md:grid-cols-2 md:items-center">
        <div className="motion-safe:animate-[fade-in-up_0.6s_ease-out]">
          <span className="inline-flex items-center rounded-full border border-[var(--color-line)] bg-[var(--color-cream-deep)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-navy)]">
            Venta y renta
          </span>

          <h1 className="mt-5 text-balance font-heading text-4xl font-medium leading-[1.05] md:text-6xl">
            Ventilación industrial para eventos y grandes espacios
          </h1>

          <p className="mt-5 max-w-md text-[var(--color-ink-soft)]">
            Renta de ventiladores industriales en Guadalajara para bodas, eventos, bodegas, naves
            y talleres, desde $950 + IVA con entrega e instalación incluidas — o cómpralos para
            uso permanente, con garantía de 3 años.
          </p>

          <p className="mt-3 max-w-md text-[var(--color-ink-soft)]">
            Ventiladores de piso, giratorios, de techo, extractores de aire y enfriadores
            evaporativos. Presencia en Guadalajara, CDMX, Monterrey, León y Culiacán.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#catalogo"
              className="inline-flex items-center rounded-md border border-[var(--color-navy)] bg-[var(--color-navy)] px-6 py-3 font-semibold text-[var(--color-cream)] transition hover:bg-transparent hover:text-[var(--color-navy)]"
            >
              Ver catálogo
            </a>
            <a
              href={linkWhatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-md border border-[var(--color-line)] px-6 py-3 font-semibold text-[var(--color-navy)] transition hover:border-[var(--color-navy)]"
            >
              Cotizar por WhatsApp
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--color-ink-soft)]">
            <span>{sucursales.length} sucursales</span>
            <span className="opacity-40">•</span>
            <span>Entrega e instalación incluida</span>
          </div>
        </div>

        <div className="relative flex items-center justify-center py-8 motion-safe:animate-[fade-in-up_0.6s_ease-out_0.15s_backwards]">
          <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-[var(--color-line)]">
            <svg
              viewBox="0 0 200 200"
              className="h-40 w-40 motion-safe:animate-[spin_48s_linear_infinite]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="aspa" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0b1f33" />
                  <stop offset="100%" stopColor="#355170" />
                </linearGradient>
              </defs>
              <path d="M100 100 C100 60,130 30,170 30 C170 70,140 100,100 100 Z" fill="url(#aspa)" />
              <path
                d="M100 100 C140 100,170 130,170 170 C130 170,100 140,100 100 Z"
                fill="url(#aspa)"
                opacity="0.85"
              />
              <path
                d="M100 100 C100 140,70 170,30 170 C30 130,60 100,100 100 Z"
                fill="url(#aspa)"
                opacity="0.7"
              />
              <path
                d="M100 100 C60 100,30 70,30 30 C70 30,100 60,100 100 Z"
                fill="url(#aspa)"
                opacity="0.55"
              />
              <circle cx="100" cy="100" r="16" fill="#f6f2e8" stroke="#0b1f33" strokeWidth="3" />
            </svg>
          </div>

          <div className="absolute -bottom-2 -left-2 rounded-xl border border-[var(--color-line)] bg-[var(--color-cream)] px-4 py-3">
            <p className="font-heading text-2xl font-medium italic text-[var(--color-navy)]">3 años</p>
            <p className="text-xs text-[var(--color-ink-soft)]">de experiencia</p>
          </div>
          <div className="absolute -right-2 -top-2 rounded-xl border border-[var(--color-line)] bg-[var(--color-cream)] px-4 py-3">
            <p className="font-heading text-2xl font-medium italic text-[var(--color-navy)]">38,000 m³/h</p>
            <p className="text-xs text-[var(--color-ink-soft)]">flujo de aire</p>
          </div>
        </div>
      </div>
    </section>
  );
}
