import SectionEyebrow from "./SectionEyebrow";

const PASOS = [
  {
    numero: "1",
    titulo: "Cotiza",
    texto:
      "Arma tu pedido en el catálogo o escríbenos directo por WhatsApp — te respondemos en minutos.",
  },
  {
    numero: "2",
    titulo: "Confirmas",
    texto:
      "Eliges renta o compra, cantidad y, si es renta, la fecha de tu evento.",
  },
  {
    numero: "3",
    titulo: "Entrega",
    texto:
      "En renta, te lo entregamos e instalamos en sitio y lo recogemos al terminar. En compra, coordinamos entrega o recolección en la sucursal más cercana.",
  },
  {
    numero: "4",
    titulo: "Listo",
    texto:
      "Pagas por WhatsApp o con tarjeta en línea vía Mercado Pago, y tu equipo queda funcionando.",
  },
];

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-[var(--color-cream)] py-16">
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionEyebrow>Proceso</SectionEyebrow>
        <h2 className="mt-3 font-heading text-3xl font-medium text-[var(--color-navy)]">
          ¿Cómo funciona?
        </h2>
        <p className="mt-2 text-[var(--color-ink-soft)]">
          De cotizar a tener el equipo funcionando, en cuatro pasos.
        </p>

        <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PASOS.map((paso) => (
            <li
              key={paso.numero}
              className="rounded-xl border border-[var(--color-line)] bg-[var(--color-cream-deep)] p-5 transition hover:-translate-y-1"
            >
              <span className="font-heading text-3xl font-medium italic text-[var(--color-navy)]">
                {paso.numero}
              </span>
              <h3 className="mt-2 font-heading text-lg font-medium text-[var(--color-navy)]">
                {paso.titulo}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
