import { SectionLabel } from "@/components/ui/section-label";

const steps = [
  {
    number: "01",
    title: "Mide dentro del sustrato",
    body: "Sonda capacitiva, pH, conductividad y temperatura. Una lectura cada 30 minutos, sin cables y sin abrir ninguna app.",
  },
  {
    number: "02",
    title: "Cruza especie y mezcla",
    body: "Un 40 % de humedad no significa lo mismo en turba que en corteza. El motor ajusta los rangos antes de juzgar la lectura.",
  },
  {
    number: "03",
    title: "Te da una orden corta",
    body: "Cuánta agua, si toca abonar o si el pH se ha ido. En la pantalla de la maceta y, si quieres el detalle, en el móvil.",
  },
];

export function Problem() {
  return (
    <section id="como-funciona" className="border-b border-line">
      <div className="shell py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionLabel index="01">El problema</SectionLabel>
            <h2 className="display mt-6 max-w-[330px] text-4xl leading-[1.02] sm:text-5xl">
              ¿Por qué se te muere la monstera?
            </h2>
            <p className="mt-6 max-w-[320px] text-sm leading-relaxed text-ink/60">
              Casi nunca es falta de cariño. Casi siempre es una mezcla que se
              quedó húmeda una semana de más.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="max-w-[650px] text-[15px] leading-relaxed text-ink/70">
              <p>
                Una etiqueta impresa no sabe qué sustrato usaste. Un medidor de
                aguja no sabe cuándo regaste por última vez ni qué especie tiene
                delante. Los dos te dan un número y te dejan sola con la
                decisión.
              </p>
              <p className="mt-4">
                La planta tampoco ayuda: una hoja amarilla puede ser exceso de
                agua, falta de luz o un abono demasiado fuerte. Para cuando la
                señal es clara, la raíz lleva días avisando.
              </p>
            </div>

            <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
              <div className="bg-surface/80 p-6 sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">
                  Lo que da un medidor normal
                </p>
                <p className="mt-5 font-mono text-[13px] leading-relaxed text-ink/75">
                  HUMEDAD 31 %
                  <br />
                  pH 5,2 · EC 410 µS/cm
                  <br />
                  TEMP 22,4 °C
                </p>
                <p className="mt-6 border-t border-line pt-3 text-xs leading-relaxed text-ink/50">
                  Cuatro números correctos. Ninguna indicación de qué hacer con
                  ellos.
                </p>
              </div>

              <div className="bg-ink p-6 text-paper sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-paper/45">
                  Lo que dice Vita
                </p>
                <p className="mt-4 font-serif text-[22px] leading-[1.22] text-paper/95">
                  Sustrato ácido y seco para una monstera en mezcla de corteza.
                  Riega hoy con agua reposada y evita abonar esta semana.
                </p>
                <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/40">
                  MONSTERA · MEZCLA AROIDEA · 31 %
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink/45">
              La diferencia no está en medir más. Está en saber qué hacer con lo
              que mides.
            </p>
          </div>
        </div>

        <div className="mt-16 grid border-t border-line md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={
                index === 0
                  ? "py-8 md:pr-8"
                  : "border-t border-line py-8 md:border-l md:border-t-0 md:px-8 md:last:pr-0"
              }
            >
              <p className="font-mono text-[9px] tracking-[0.18em] text-ink/35">
                {step.number}
              </p>
              <h3 className="mt-3 font-serif text-xl">{step.title}</h3>
              <p className="mt-2 max-w-[320px] text-[13px] leading-relaxed text-ink/60">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
