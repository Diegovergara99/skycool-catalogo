import { listaCiudades } from "@/lib/sucursales";
import SectionEyebrow from "./SectionEyebrow";

const PREGUNTAS = [
  {
    pregunta: "¿Me conviene rentar o comprar?",
    respuesta:
      "Si es para un evento puntual —boda, feria, jaripeo— te conviene rentar. Si necesitas ventilación todos los días —taller, bodega, gimnasio— comprar te sale mejor a largo plazo.",
  },
  {
    pregunta: "¿Qué incluye la renta?",
    respuesta:
      "Entrega, instalación en sitio y recolección del equipo al terminar tu evento — tú no cargas ni conectas nada.",
  },
  {
    pregunta: "¿Cómo puedo pagar?",
    respuesta:
      "Coordinas y pagas por WhatsApp, o pagas con tarjeta en línea de forma segura con Mercado Pago.",
  },
  {
    pregunta: "¿En qué ciudades tienen cobertura?",
    respuesta: `Tenemos sucursales en ${listaCiudades()}.`,
  },
  {
    pregunta: "¿Los equipos de venta tienen garantía?",
    respuesta: "Sí, todo nuestro equipo de venta incluye garantía de 3 años contra defectos de fábrica.",
  },
  {
    pregunta: "¿Cuánto tarda la entrega?",
    respuesta:
      "Depende de tu ciudad y la disponibilidad del equipo — cotiza por WhatsApp y te confirmamos fecha exacta antes de que pagues.",
  },
];

export default function Faq() {
  return (
    <section id="preguntas-frecuentes" className="bg-[var(--color-cream)] py-16">
      <div className="relative mx-auto max-w-3xl px-4">
        <SectionEyebrow>Dudas frecuentes</SectionEyebrow>
        <h2 className="mt-3 font-heading text-3xl font-medium text-[var(--color-navy)]">
          Preguntas frecuentes
        </h2>

        <div className="mt-8 space-y-3">
          {PREGUNTAS.map((item) => (
            <details
              key={item.pregunta}
              className="group rounded-lg border border-[var(--color-line)] bg-[var(--color-cream-deep)] p-4 open:bg-[var(--color-cream-deep)]"
            >
              <summary className="cursor-pointer list-none font-heading text-base font-medium text-[var(--color-navy)] marker:content-none">
                <span className="flex items-center justify-between gap-3">
                  {item.pregunta}
                  <span
                    aria-hidden="true"
                    className="text-[var(--color-navy)] transition group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-2 text-sm text-[var(--color-ink-soft)]">{item.respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
