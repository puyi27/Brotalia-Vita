import type { Metadata } from "next";
import Link from "next/link";
import { Simulator } from "@/components/simulator/simulator";

export const metadata: Metadata = {
  title: "Simulador en vivo",
  description:
    "Prueba la sonda Brotalia Vita: cambia especie, sustrato y lecturas de humedad, pH, nutrientes y temperatura. La pantalla y la app responden en directo.",
};

const tips = [
  {
    number: "01",
    title: "Empieza por el calor",
    body: "Pulsa «Día caluroso sin riego» y baja la humedad. La pantalla cambia de orden sin esperar a la app.",
  },
  {
    number: "02",
    title: "Cambia de especie, no de lectura",
    body: "Con la misma humedad, pasa de Monstera a Sansevieria. Lo que era un riego pendiente se convierte en exceso de agua.",
  },
  {
    number: "03",
    title: "Entra en el móvil",
    body: "Desliza dentro del teléfono y alterna Gratis y Premium para ver el historial de 30 días y los avisos del tiempo.",
  },
];

export default function DemoPage() {
  return (
    <div className="border-b border-line">
      <div className="shell pb-20 pt-12 sm:pt-16">
        <p className="eyebrow flex flex-wrap items-center gap-3">
          <Link href="/" className="transition-colors hover:text-ink">
            Inicio
          </Link>
          <span aria-hidden="true" className="h-px w-6 bg-line" />
          <span>Demo en vivo</span>
        </p>

        <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h1 className="display max-w-[760px] text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.98]">
            La misma demo que usamos en las presentaciones.
          </h1>
          <div className="max-w-[360px]">
            <p className="text-sm leading-relaxed text-ink/60">
              Elige una especie, cambia el sustrato y mueve la humedad. La
              pantalla de la maceta y la app responden a la vez, con el mismo
              motor que interpreta las lecturas reales.
            </p>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
              3 escenarios rápidos · 5 especies · 4 sustratos
            </p>
          </div>
        </div>

        <div className="mt-10">
          <Simulator />
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
          {tips.map((tip) => (
            <div key={tip.number}>
              <p className="font-mono text-[9px] tracking-[0.16em] text-ink/35">
                {tip.number}
              </p>
              <h2 className="mt-2 font-serif text-xl">{tip.title}</h2>
              <p className="mt-1.5 max-w-[320px] text-[12px] leading-relaxed text-ink/55">
                {tip.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-ink/35">
            Funciona con ratón, teclado y dedo. Sin instalar nada.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#precios" className="btn-primary">
              Reservar una unidad piloto
            </Link>
            <Link href="/#especificaciones" className="btn-ghost">
              Ver especificaciones
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
