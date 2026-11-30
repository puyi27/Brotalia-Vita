import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Información de la demo",
  description:
    "Privacidad, condiciones de reserva y cookies del proyecto piloto Brotalia Vita.",
};

export default function LegalPage() {
  return (
    <div className="border-b border-line">
      <article className="shell max-w-[780px] pb-20 pt-12 sm:pt-16">
        <Link
          href="/"
          className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45 transition-colors hover:text-ink"
        >
          Volver al inicio
        </Link>

        <p className="eyebrow mt-10">Documentos</p>
        <h1 className="display mt-4 text-4xl leading-[1.02] sm:text-5xl">
          Información de la demo.
        </h1>
        <p className="mt-6 max-w-[620px] text-[15px] leading-relaxed text-ink/65">
          Brotalia Vita es un proyecto piloto de hardware y software. Esta web
          enseña el producto, el simulador y el flujo de reserva, pero no
          procesa pagos ni almacena datos personales.
        </p>

        <div className="mt-8 border border-clay/25 bg-surface/60 px-5 py-4 text-[12px] leading-relaxed text-ink/55">
          Textos de demostración. No constituyen documentación legal definitiva
          ni un contrato de compra. La tienda no está activa.
        </div>

        <section id="privacidad" className="mt-12 scroll-mt-28">
          <p className="eyebrow">01</p>
          <h2 className="display mt-2 text-3xl">Privacidad</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/65">
            <p>
              Los formularios de esta web son una simulación. Los datos que
              escribes se quedan en la memoria del navegador mientras la página
              está abierta y desaparecen al recargar. No se envían a ningún
              servidor, no se guardan en una base de datos y no se comparten con
              terceros.
            </p>
            <p>
              No usamos herramientas de analítica, píxeles publicitarios ni
              perfilado. Las preferencias del carrito viven solo en la sesión
              actual de la demo.
            </p>
          </div>
        </section>

        <section
          id="terminos"
          className="mt-10 border-t border-line scroll-mt-28 pt-8"
        >
          <p className="eyebrow">02</p>
          <h2 className="display mt-2 text-3xl">Condiciones de reserva</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/65">
            <p>
              La reserva del lote piloto es una demostración de flujo: no se
              cobra ninguna cantidad, no se crea un pedido real y el número de
              socio fundador es simbólico. El precio mostrado, 59,99 €, sirve
              para explicar la oferta.
            </p>
            <p>
              Cuando la tienda esté activa, el cobro se realizará al confirmar
              la disponibilidad de la unidad y el envío, con un plazo de
              devolución de 30 días desde la entrega. Las fechas de fabricación
              son estimaciones y se comunicarán por email antes de cobrar.
            </p>
          </div>
        </section>

        <section
          id="cookies"
          className="mt-10 border-t border-line scroll-mt-28 pt-8"
        >
          <p className="eyebrow">03</p>
          <h2 className="display mt-2 text-3xl">Cookies</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/65">
            <p>
              Esta demo no instala cookies de seguimiento ni de publicidad. El
              estado del carrito y del simulador se mantiene en memoria durante
              la visita y no se conserva entre sesiones.
            </p>
            <p>
              Si en el futuro se añade analítica o un sistema de reservas real,
              esta página se actualizará antes de activarlo y se pedirá
              consentimiento cuando corresponda.
            </p>
          </div>
        </section>

        <section
          id="piloto"
          className="mt-10 border-t border-line scroll-mt-28 pt-8"
        >
          <p className="eyebrow">04</p>
          <h2 className="display mt-2 text-3xl">Aviso de proyecto piloto</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/65">
            La edición piloto se fabrica con impresión 3D, componentes de
            catálogo y montaje manual en lotes de 50 unidades. Las
            especificaciones pueden cambiar antes de la producción final. Las
            imágenes del dispositivo son una representación visual, no una
            fotografía del prototipo.
          </p>
        </section>
      </article>
    </div>
  );
}
