"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useCarrito } from "@/lib/carrito-context";

const ENLACES = [
  { href: "/#catalogo", etiqueta: "Catálogo" },
  { href: "/#nosotros", etiqueta: "Nosotros" },
  { href: "/blog", etiqueta: "Blog" },
  { href: "/#sucursales", etiqueta: "Sucursales" },
  { href: "/#contacto", etiqueta: "Contacto" },
];

export default function Header() {
  const { cantidadTotal, abrirCarrito } = useCarrito();
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    if (!menuAbierto) return;
    function alPresionarTecla(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuAbierto(false);
    }
    window.addEventListener("keydown", alPresionarTecla);
    return () => window.removeEventListener("keydown", alPresionarTecla);
  }, [menuAbierto]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-cream)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center">
          <Image
            src="/logo-wordmark.png"
            alt="SkyCool"
            width={900}
            height={275}
            priority
            className="h-8 w-auto"
          />
        </a>

        <nav className="hidden gap-6 text-sm font-medium text-[var(--color-ink-soft)] md:flex">
          {ENLACES.map((enlace) => (
            <a
              key={enlace.href}
              href={enlace.href}
              className="transition hover:text-[var(--color-navy)]"
            >
              {enlace.etiqueta}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={abrirCarrito}
            className="relative flex h-11 items-center justify-center rounded-md border border-[var(--color-navy)] bg-[var(--color-cream)] px-4 text-sm font-semibold text-[var(--color-navy)] transition hover:bg-[var(--color-navy)] hover:text-[var(--color-cream)]"
          >
            Carrito
            {cantidadTotal > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-navy)] text-xs font-bold text-[var(--color-cream)]">
                {cantidadTotal}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--color-line)] text-[var(--color-navy)] md:hidden"
          >
            {menuAbierto ? (
              <span className="text-xl leading-none">×</span>
            ) : (
              <span className="flex flex-col gap-1">
                <span className="block h-0.5 w-5 bg-[var(--color-navy)]" />
                <span className="block h-0.5 w-5 bg-[var(--color-navy)]" />
                <span className="block h-0.5 w-5 bg-[var(--color-navy)]" />
              </span>
            )}
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav
          id="menu-movil"
          aria-label="Menú móvil"
          className="flex flex-col gap-1 border-t border-[var(--color-line)] bg-[var(--color-cream)] px-4 py-3 font-heading text-base font-medium text-[var(--color-navy)] md:hidden"
        >
          {ENLACES.map((enlace) => (
            <a
              key={enlace.href}
              href={enlace.href}
              onClick={() => setMenuAbierto(false)}
              className="rounded-md px-2 py-2 transition hover:bg-[var(--color-cream-deep)] hover:text-[var(--color-navy)]"
            >
              {enlace.etiqueta}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
