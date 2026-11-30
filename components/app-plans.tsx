import { Check, Minus } from "lucide-react";

const freeFeatures = [
  { label: "1 maceta y diagnóstico base", included: true },
  { label: "Orden de riego en la pantalla y el móvil", included: true },
  { label: "Historial de 7 días", included: true },
  { label: "Avisos de riego y temperatura", included: true },
  { label: "Varias macetas y alertas del tiempo", included: false },
];

const premiumFeatures = [
  "Macetas ilimitadas",
  "Historial de 30 días y comparación entre macetas",
  "Alertas del tiempo y riesgo de heladas",
  "Recomendación de sustrato y pauta de abono",
  "Exportación de lecturas en CSV",
];

export function AppPlans() {
  return (
    <div className="mt-14 border-t border-line pt-12">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">App incluida</p>
          <h3 className="display mt-3 max-w-[340px] text-3xl leading-tight sm:text-4xl">
            El dispositivo mide. La app acompaña.
          </h3>
        </div>
        <p className="max-w-[480px] text-sm leading-relaxed text-ink/60 lg:col-span-6 lg:col-start-7">
          El plan gratuito no caduca y no tiene anuncios. Premium añade memoria,
          varias macetas y contexto meteorológico para quien tiene más de una
          planta o viaja a menudo.
        </p>
      </div>

      <div className="mt-8 grid border border-line bg-paper md:grid-cols-2">
        <div className="p-6 sm:p-9 md:border-r md:border-line">
          <div className="flex items-baseline justify-between">
            <h4 className="font-serif text-2xl">Gratis</h4>
            <span className="font-mono text-lg">0 €</span>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-ink/55">
            Para una maceta y las dudas del día a día.
          </p>
          <ul className="mt-6 space-y-3 border-t border-line pt-5">
            {freeFeatures.map((feature) => (
              <li key={feature.label} className="flex gap-2.5">
                {feature.included ? (
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sprout"
                    strokeWidth={1.8}
                  />
                ) : (
                  <Minus
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink/20"
                    strokeWidth={1.8}
                  />
                )}
                <span
                  className={
                    feature.included
                      ? "text-[13px] text-ink/70"
                      : "text-[13px] text-ink/35"
                  }
                >
                  {feature.label}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-ink/35">
            Incluido con cualquier unidad
          </p>
        </div>

        <div className="border-t border-line bg-surface/70 p-6 sm:p-9 md:border-t-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="flex items-center gap-2 font-serif text-2xl">
              Premium
              <span className="border border-sprout/40 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-sprout">
                3 meses gratis
              </span>
            </h4>
            <span className="font-mono text-lg">2,99 €/mes</span>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-ink/55">
            Para colecciones, terrazas y plantas que no viven en la misma
            habitación.
          </p>
          <ul className="mt-6 space-y-3 border-t border-line pt-5">
            {premiumFeatures.map((feature) => (
              <li key={feature} className="flex gap-2.5">
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sprout"
                  strokeWidth={1.8}
                />
                <span className="text-[13px] text-ink/70">{feature}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-ink/35">
            24,99 €/año · se cancela cuando quieras
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-ink/40">
        Sin anuncios y sin vender datos de tus plantas. El plan gratuito se
        queda gratis: no hay prueba que caduque a los 30 días.
      </p>
    </div>
  );
}
