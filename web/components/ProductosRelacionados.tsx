import Link from "next/link";
import { paginasProducto } from "@/lib/paginasProducto";

interface ProductosRelacionadosProps {
  idActual: string;
}

/**
 * Enlaza cada página de producto con las otras 4 — antes ninguna página de
 * producto enlazaba a otra (solo se llegaba a ellas desde el catálogo de la
 * portada), lo cual dejaba huérfano el enlazado interno entre fichas.
 */
export default function ProductosRelacionados({ idActual }: ProductosRelacionadosProps) {
  const otros = paginasProducto.filter((p) => p.id !== idActual);

  return (
    <div className="mt-10 border-t border-[var(--color-line)] pt-8">
      <h2 className="font-heading text-lg font-medium text-[var(--color-navy)]">
        También te puede interesar
      </h2>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {otros.map((p) => (
          <li key={p.id}>
            <Link
              href={p.ruta}
              className="block rounded-lg border border-[var(--color-line)] bg-[var(--color-cream-deep)] p-4 text-sm font-medium text-[var(--color-navy)] transition hover:border-[var(--color-navy)]"
            >
              {p.nombre}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
