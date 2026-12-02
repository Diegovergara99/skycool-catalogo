import Image from "next/image";

const ENLACES = [
  { href: "/#catalogo", etiqueta: "Catálogo" },
  { href: "/#nosotros", etiqueta: "Nosotros" },
  { href: "/blog", etiqueta: "Blog" },
  { href: "/#sucursales", etiqueta: "Sucursales" },
  { href: "/#contacto", etiqueta: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-cream)] pb-24 pt-10 text-[var(--color-ink-soft)] sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <Image src="/logo-wordmark.png" alt="SkyCool" width={900} height={275} className="h-7 w-auto" />
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {ENLACES.map((enlace) => (
            <a key={enlace.href} href={enlace.href} className="hover:text-[var(--color-navy)]">
              {enlace.etiqueta}
            </a>
          ))}
          <a href="/aviso-de-privacidad" className="hover:text-[var(--color-navy)]">
            Aviso de privacidad
          </a>
        </nav>
        <p className="text-xs text-[var(--color-ink-soft)] opacity-70">
          © {new Date().getFullYear()} SkyCool. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
