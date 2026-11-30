"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import { HeroDevice } from "@/components/hero-device";
import { productById } from "@/lib/catalog";
import { buildPreset, diagnose } from "@/lib/diagnosis-engine";
import { formatCurrency } from "@/lib/format";
import type { PresetId } from "@/lib/types";
import { cn } from "@/lib/utils";

const scenarios: { id: PresetId; label: string; caption: string }[] = [
  { id: "optimal", label: "En rango", caption: "lectura estable" },
  { id: "hot-dry", label: "Suelo seco", caption: "tres días sin regar" },
  { id: "overwatered", label: "Exceso de agua", caption: "riego doble" },
];

const microSpecs = [
  { label: "Medición", value: "cada 30 min" },
  { label: "Conexión", value: "BLE + Wi-Fi" },
  { label: "Autonomía", value: "6–8 semanas" },
];

export function Hero() {
  const { addItem } = useCart();
  const [index, setIndex] = useState(1);
  const reduce = useReducedMotion();

  const scenario = scenarios[index];
  const reading = buildPreset("monstera", "aroides", scenario.id);
  const diagnosis = diagnose("monstera", "aroides", reading);
  const price = formatCurrency(productById.vita.priceCents);

  const cycle = () => setIndex((current) => (current + 1) % scenarios.length);

  return (
    <section className="border-b border-line">
      <div className="shell grid gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        <motion.div
          className="lg:col-span-5"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            Sonda de sustrato · Edición piloto 001
          </p>

          <h1 className="display mt-6 text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.96]">
            Escucha a tu planta
            <span className="block text-ink/50">antes de que sea tarde.</span>
          </h1>

          <p className="mt-7 max-w-[530px] text-[15px] leading-relaxed text-ink/70 sm:text-base">
            Brotalia Vita mide humedad, pH, nutrientes y temperatura dentro de
            la maceta, cruza esos datos con tu especie y tu sustrato, y te dice
            exactamente qué hacer. En su propia pantalla o en tu móvil.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => addItem("vita")}
              className="btn-primary"
            >
              Reservar unidad piloto — {price}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
            <Link href="/#demo" className="btn-ghost">
              Probar simulador en vivo
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <p className="mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-ink/40">
            Sin pago ahora · 3 meses de Premium · Devolución en 30 días
          </p>

          <dl className="mt-9 grid grid-cols-3 gap-3 border-t border-line pt-5">
            {microSpecs.map((spec) => (
              <div key={spec.label}>
                <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-ink/35">
                  {spec.label}
                </dt>
                <dd className="mt-1 font-mono text-[10px] text-ink/70 sm:text-[11px]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className="lg:col-span-7 lg:col-start-6"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto max-w-[510px]">
            <button
              type="button"
              onClick={cycle}
              aria-label="Ver la siguiente lectura simulada en el dispositivo"
              className="block w-full cursor-pointer appearance-none border-0 bg-transparent p-0 text-left"
            >
              <HeroDevice diagnosis={diagnosis} />
            </button>

            <div className="mt-1 border-t border-line pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
                  Monstera · mezcla aroidea
                  <span className="ml-2 text-ink/60">— {scenario.caption}</span>
                </p>
                <div
                  role="group"
                  aria-label="Escenario de lectura"
                  className="flex gap-4"
                >
                  {scenarios.map((item, itemIndex) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={itemIndex === index}
                      onClick={() => setIndex(itemIndex)}
                      className={cn(
                        "border-b pb-0.5 pt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors",
                        itemIndex === index
                          ? "border-ink text-ink"
                          : "border-transparent text-ink/40 hover:text-ink/70",
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/30">
                Lectura simulada · toca el dispositivo para avanzar
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
