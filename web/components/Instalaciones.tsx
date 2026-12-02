import Image from "next/image";
import SectionEyebrow from "./SectionEyebrow";

const FOTOS = [
  {
    src: "/imagenes/instalaciones/ventilador-techo-instalado.jpg",
    alt: "Ventilador de techo industrial instalado, vista de las aspas",
    descripcion: "Ventilador de techo industrial instalado en nave industrial",
  },
  {
    src: "/imagenes/instalaciones/ventilador-techo-bodega.jpg",
    alt: "Ventilador de techo industrial funcionando en una bodega con rollos de tela",
    descripcion: "Ventilador de techo instalado en bodega textil",
  },
  {
    src: "/imagenes/instalaciones/ventilador-piso-instalado.jpg",
    alt: "Ventilador de piso industrial instalado en un área de recepción",
    descripcion: "Ventilador de piso instalado en área de recepción",
  },
  {
    src: "/imagenes/instalaciones/enfriador-evaporativo-instalado.jpg",
    alt: "Enfriador evaporativo instalado en una planta industrial",
    descripcion: "Enfriador evaporativo instalado en planta industrial",
  },
];

export default function Instalaciones() {
  return (
    <section className="bg-[var(--color-cream)] py-16">
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionEyebrow>Casos reales</SectionEyebrow>
        <h2 className="mt-3 font-heading text-3xl font-medium text-[var(--color-navy)]">
          Instalaciones reales
        </h2>
        <p className="mt-2 text-[var(--color-ink-soft)]">
          Equipo SkyCool trabajando en sitio, no solo en catálogo.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FOTOS.map((foto) => (
            <figure
              key={foto.src}
              className="group overflow-hidden rounded-lg border border-[var(--color-line)] bg-[var(--color-cream-deep)] transition hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-cream)]">
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-cover transition duration-300 group-hover:scale-110"
                />
              </div>
              <figcaption className="p-3 text-xs text-[var(--color-ink-soft)]">
                {foto.descripcion}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
