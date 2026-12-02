import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SectionEyebrow from "./SectionEyebrow";

describe("SectionEyebrow", () => {
  it("muestra el texto dado", () => {
    render(<SectionEyebrow>Sobre nosotros</SectionEyebrow>);
    expect(screen.getByText("Sobre nosotros")).toBeInTheDocument();
  });

  it("usa navy sobre hueso por defecto (todo el sitio quedó en fondo claro)", () => {
    render(<SectionEyebrow>Catálogo</SectionEyebrow>);
    expect(screen.getByText("Catálogo").className).toContain("text-[var(--color-navy)]");
  });

  it("variant='dark' usa la misma paleta navy sobre hueso (ya no hay secciones oscuras)", () => {
    render(<SectionEyebrow variant="dark">Sobre nosotros</SectionEyebrow>);
    expect(screen.getByText("Sobre nosotros").className).toContain("text-[var(--color-navy)]");
  });
});
