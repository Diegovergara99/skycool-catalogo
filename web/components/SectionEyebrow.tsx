interface SectionEyebrowProps {
  children: React.ReactNode;
  variant?: "light" | "dark";
}

// Todo el sitio quedó sobre fondo hueso (dirección premium aprobada), así
// que ambas variantes usan la misma paleta navy-sobre-hueso — se mantiene
// la prop "light"/"dark" para no tener que tocar cada sección que ya la
// pasa, aunque ya no haya secciones con fondo oscuro de verdad.
const ESTILOS = {
  light: "border-[var(--color-line)] bg-[var(--color-cream-deep)] text-[var(--color-navy)]",
  dark: "border-[var(--color-line)] bg-[var(--color-cream-deep)] text-[var(--color-navy)]",
};

export default function SectionEyebrow({ children, variant = "light" }: SectionEyebrowProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] ${ESTILOS[variant]}`}
    >
      {children}
    </span>
  );
}
