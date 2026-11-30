"use client";

import { ArrowRight, Check, Plus } from "lucide-react";
import { AppPlans } from "@/components/app-plans";
import { useCart } from "@/components/cart/cart-context";
import { SectionLabel } from "@/components/ui/section-label";
import { PILOT_TOTAL, productById, products } from "@/lib/catalog";
import { formatCurrency } from "@/lib/format";

const founderBenefits = [
  {
    title: "Precio cerrado, también después",
    detail:
      "59,99 € ahora y en las siguientes tandas del primer lote. El mismo precio se mantiene en fundas y accesorios de la primera generación.",
  },
  {
    title: "Ventaja permanente en el autorriego",
    detail:
      "15 % reservado para el módulo de autorriego y las carcasas de repuesto cuando estén disponibles.",
  },
  {
    title: "Una voz en el desarrollo",
    detail:
      "Un correo cada dos meses con lo que estamos probando y una pregunta concreta. Nada de newsletters automáticas.",
  },
  {
    title: "30 días para devolverlo",
    detail:
      "Si la sonda no encaja con tu forma de regar, la recogemos y devolvemos el importe sin preguntas.",
  },
];

function PilotBar({ reserved }: { reserved: number }) {
  const percent = Math.min(100, Math.round((reserved / PILOT_TOTAL) * 100));

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.08em]">
        <span className="text-ink/60">
          {reserved} de {PILOT_TOTAL} unidades piloto reservadas
        </span>
        <span className="text-ink/35">{percent} %</span>
      </div>
      <div
        className="mt-2 h-[3px] bg-line"
        role="progressbar"
        aria-valuenow={reserved}
        aria-valuemin={0}
        aria-valuemax={PILOT_TOTAL}
        aria-label="Unidades del lote piloto reservadas"
      >
        <div
          className="h-full bg-ink transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.08em] text-ink/35">
        Quedan {Math.max(0, PILOT_TOTAL - reserved)} · cada reserva bloquea el
        precio 14 días
      </p>
    </div>
  );
}

export function Shop() {
  const { addItem, reserved } = useCart();
  const single = productById.vita;
  const packs = products.filter((product) => product.id !== "vita");

  return (
    <section id="precios" className="border-b border-line">
      <div className="shell py-20 sm:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="05">Tienda</SectionLabel>
            <h2 className="display mt-6 max-w-[620px] text-4xl leading-[1.02] sm:text-5xl">
              Un precio claro. Un lote pequeño.
            </h2>
          </div>
          <p className="max-w-[380px] text-[13px] leading-relaxed text-ink/55 lg:col-span-4 lg:col-start-9 lg:pt-2">
            Reservas abiertas hasta completar las 50 unidades piloto. El cobro
            se hace al confirmar el envío, nunca antes.
          </p>
        </div>

        <div className="mt-10 border border-line bg-paper">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">Unidad individual</p>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl">
                    Brotalia Vita
                  </h3>
                </div>
                <span className="shrink-0 border border-line px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/45">
                  Lote 001
                </span>
              </div>

              <p className="mt-4 max-w-[430px] text-sm leading-relaxed text-ink/60">
                La misma sonda sirve para macetas de 18 a 26 cm. Se configura
                desde la app en dos minutos y sigue funcionando sin conexión: la
                pantalla siempre está encendida.
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {single.includes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-[12px] leading-relaxed text-ink/65"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sprout"
                      strokeWidth={1.8}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <span className="font-mono text-[42px] leading-none tracking-tight">
                  {formatCurrency(single.priceCents)}
                </span>
              </div>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/40">
                IVA incluido · envío gratis en península
              </p>
            </div>

            <div className="border-t border-line bg-surface p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-10">
              <p className="eyebrow">Lote piloto 001</p>
              <p className="mt-3 max-w-[340px] text-[13px] leading-relaxed text-ink/65">
                Para los primeros 100 compradores. La unidad sale con la funda
                estanca de repuesto y tres meses de app Premium.
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-line pt-4">
                <li className="flex items-baseline justify-between gap-3">
                  <span className="text-[12px] text-ink/60">
                    App Premium
                  </span>
                  <span className="font-mono text-[10px] text-ink/70">
                    3 meses
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-3">
                  <span className="text-[12px] text-ink/60">
                    Funda estanca de repuesto
                  </span>
                  <span className="font-mono text-[10px] text-ink/70">
                    incluida
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-3">
                  <span className="text-[12px] text-ink/60">
                    Devolución
                  </span>
                  <span className="font-mono text-[10px] text-ink/70">
                    30 días
                  </span>
                </li>
              </ul>

              <div className="mt-7">
                <PilotBar reserved={reserved} />
              </div>

              <button
                type="button"
                onClick={() => addItem("vita")}
                disabled={reserved >= PILOT_TOTAL}
                className="btn-primary mt-5 w-full"
              >
                {reserved >= PILOT_TOTAL
                  ? "Lote completo"
                  : `Reservar por ${formatCurrency(single.priceCents)}`}
                {reserved < PILOT_TOTAL ? (
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                ) : null}
              </button>
              <p className="mt-3 text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-ink/35">
                No se cobra nada ahora. Confirmamos stock por email.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-serif text-2xl">Packs para varias macetas</h3>

          <div className="mt-4 divide-y divide-line border border-line">
            {packs.map((product) => {
              return (
                <div
                  key={product.id}
                  className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 lg:px-7"
                >
                  <div>
                    <p className="font-serif text-xl">{product.name}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-ink/55">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 sm:justify-end">
                    <span className="font-mono text-lg">
                      {formatCurrency(product.priceCents)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addItem(product.id)}
                      className="inline-flex items-center gap-1.5 border border-ink/25 px-3.5 py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors hover:border-ink hover:bg-surface"
                    >
                      <Plus className="h-3 w-3" strokeWidth={1.5} />
                      Añadir
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 bg-ink p-7 text-paper sm:p-10 lg:p-12">
          <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-paper/45">
                Socios fundadores
              </p>
              <h3 className="mt-4 max-w-[360px] font-serif text-3xl leading-tight sm:text-4xl">
                Reservar ahora tiene contrapartida.
              </h3>
              <p className="mt-4 max-w-[360px] text-[13px] leading-relaxed text-paper/60">
                No pedimos dinero por adelantado ni prometemos fechas que no
                controlamos. Estas son las ventajas concretas de entrar en el
                primer lote.
              </p>
            </div>

            <ul className="border-t border-paper/15">
              {founderBenefits.map((benefit, index) => (
                <li
                  key={benefit.title}
                  className="flex gap-4 border-b border-paper/15 py-4"
                >
                  <span className="pt-0.5 font-mono text-[9px] text-paper/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[13px] text-paper/85">{benefit.title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-paper/45">
                      {benefit.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <AppPlans />
      </div>
    </section>
  );
}
