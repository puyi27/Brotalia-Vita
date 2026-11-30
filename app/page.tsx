import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Comparison } from "@/components/comparison";
import { Distribution } from "@/components/distribution";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { Shop } from "@/components/shop";
import { Simulator } from "@/components/simulator/simulator";
import { Specs } from "@/components/specs";
import { SectionLabel } from "@/components/ui/section-label";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />

      <section id="demo" className="border-b border-line bg-surface/40">
        <div className="shell py-20 sm:py-28">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <SectionLabel index="02">Demo en vivo</SectionLabel>
              <h2 className="display mt-6 max-w-[680px] text-4xl leading-[1.02] sm:text-5xl">
                Mueve los sensores. Mira cómo cambia la recomendación.
              </h2>
            </div>
            <p className="max-w-[350px] text-sm leading-relaxed text-ink/55">
              El dispositivo y la app reciben la misma lectura. Sin vídeos ni
              capturas: el motor de diagnóstico está funcionando aquí mismo, con
              cinco especies y cuatro sustratos.
            </p>
          </div>

          <div className="mt-10">
            <Simulator />
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[560px] text-xs leading-relaxed text-ink/45">
              Cambia de especie sin tocar la humedad y observa cómo la misma
              lectura pasa de seca a exceso de agua. Es la diferencia entre
              medir y entender.
            </p>
            <Link
              href="/demo"
              className="inline-flex shrink-0 items-center gap-1.5 border-b border-ink/30 pb-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
            >
              Abrir en pantalla completa
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      <Specs />
      <Comparison />
      <Shop />
      <Distribution />
    </>
  );
}
