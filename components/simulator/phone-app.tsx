"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BatteryMedium,
  Bluetooth,
  CloudSun,
  Lock,
  Signal,
  Wifi,
} from "lucide-react";
import { useMemo, useState } from "react";
import { BrotaliaLogo } from "@/components/brotalia-logo";
import { HistoryChart } from "@/components/simulator/history-chart";
import { substrateById } from "@/lib/botanical-data";
import { buildHistory } from "@/lib/diagnosis-engine";
import { formatDecimal } from "@/lib/format";
import type {
  Diagnosis,
  MetricState,
  SensorReading,
  SpeciesProfile,
  SubstrateProfile,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const stateLabels: Record<MetricState, string> = {
  low: "Bajo",
  ideal: "En rango",
  high: "Alto",
};

const otherPots = ["Monstera", "Pothos", "Ficus"];

function climateMessage(
  reading: SensorReading,
  species: SpeciesProfile,
): string {
  const max = species.ideal.temperature.max;
  const min = species.ideal.temperature.min;

  if (reading.temperature > max) {
    return `La sonda ya lee ${formatDecimal(reading.temperature)} °C dentro de la maceta. Si la previsión sube de ${max + 3} °C, adelanta el riego a primera hora y aparta la maceta del cristal.`;
  }

  if (reading.temperature < min) {
    return `Sustrato a ${formatDecimal(reading.temperature)} °C. No riegues hasta que recupere ${min} °C: el agua fría sobre raíz fría se queda parada.`;
  }

  return "Sin cambios bruscos previstos esta semana. La próxima revisión, cuando la humedad baje del mínimo marcado.";
}

export function PhoneApp({
  diagnosis,
  reading,
  species,
  substrate,
}: {
  diagnosis: Diagnosis;
  reading: SensorReading;
  species: SpeciesProfile;
  substrate: SubstrateProfile;
}) {
  const [premium, setPremium] = useState(true);
  const reduce = useReducedMotion();
  const days = premium ? 30 : 7;

  const history = useMemo(
    () => buildHistory(species.id, substrate.id, reading, days),
    [species.id, substrate.id, reading, days],
  );

  const preferred = substrateById[species.preferredSubstrate];
  const moistureRange = diagnosis.targets.moisture;
  const dotClass =
    diagnosis.tone === "good"
      ? "bg-sprout"
      : diagnosis.tone === "watch"
        ? "bg-amber"
        : "bg-clay";

  const substrateMessage =
    preferred.id === substrate.id
      ? `La ${substrate.phrase} es la mezcla que mejor le va. Mantén el drenaje libre y no la compactes al trasplantar.`
      : `Esta especie agradece ${preferred.phrase}. La actual ${
          substrate.retention > preferred.retention
            ? "retiene más agua de la ideal"
            : "drena más rápido de lo ideal"
        }; ajusta la frecuencia de riego.`;

  return (
    <div className="mx-auto w-full max-w-[370px]">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
          App móvil
        </p>
        <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-sprout" />
          Sincronizada
        </p>
      </div>

      <div className="relative rounded-[42px] border border-ink/20 bg-ink p-[7px] shadow-[0_34px_70px_-40px_rgba(21,59,39,0.65)]">
        <div className="relative flex h-[720px] flex-col overflow-hidden rounded-[36px] bg-paper lg:h-[760px]">
          <div className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-ink" />

          <div className="flex items-center justify-between pl-6 pr-5 pb-1 pt-3 font-mono text-[9px] text-ink/60">
            <span>9:41</span>
            <span className="flex items-center gap-1.5">
              <Signal className="h-3 w-3" strokeWidth={1.5} />
              <Wifi className="h-3 w-3" strokeWidth={1.5} />
              <BatteryMedium className="h-3.5 w-3.5" strokeWidth={1.5} />
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
            <BrotaliaLogo size="sm" />
            <span className="inline-flex items-center gap-1.5 border border-line px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-ink/45">
              <Bluetooth className="h-2.5 w-2.5" strokeWidth={1.5} />
              BLE
            </span>
          </div>

          <div className="quiet-scroll flex-1 overflow-y-auto px-5 pb-8 pt-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/40">
                  Maceta 01 · salón
                </p>
                <h2 className="mt-1 font-serif text-[23px] leading-none">
                  {species.shortName}
                </h2>
                <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-ink/45">
                  {substrate.name} · {species.potDiameterCm} cm
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[7px] uppercase tracking-[0.1em] text-ink/40">
                  ahora
                </p>
                <p className="mt-1 font-mono text-[7px] text-ink/30">hace 4 s</p>
              </div>
            </div>

            <div className="mt-4 border border-line bg-surface/70 p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/50">
                  <span className={cn("h-1.5 w-1.5 rounded-full", dotClass)} />
                  {diagnosis.badge}
                </span>
                <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-ink/30">
                  Diagnóstico
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={diagnosis.kind}
                  initial={reduce ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="mt-2 font-serif text-[21px] leading-[1.15]">
                    {diagnosis.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-ink/60">
                    {diagnosis.summary}
                  </p>
                </motion.div>
              </AnimatePresence>

              {diagnosis.notes.length > 0 ? (
                <div className="mt-3 space-y-1.5 border-t border-line pt-2.5">
                  {diagnosis.notes.slice(0, 2).map((note) => (
                    <p
                      key={note}
                      className="border-l border-clay/40 pl-2 text-[9.5px] leading-relaxed text-ink/45"
                    >
                      {note}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="mt-3 grid grid-cols-2 border-l border-t border-line">
              {diagnosis.metrics.map((metric) => (
                <div
                  key={metric.key}
                  className="border-b border-r border-line px-3 py-2.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[7.5px] uppercase tracking-[0.08em] text-ink/35">
                      {metric.label}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[7px] uppercase tracking-[0.06em]",
                        metric.state === "ideal" ? "text-ink/30" : "text-clay",
                      )}
                    >
                      {stateLabels[metric.state]}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[16px] leading-none">
                    {metric.value}
                    {metric.unit ? (
                      <span className="ml-0.5 text-[8px] text-ink/40">
                        {metric.unit}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.04em] text-ink/25">
                    ideal {metric.ideal}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-baseline justify-between">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/45">
                Qué hacer
              </p>
              <p className="font-mono text-[7px] uppercase tracking-[0.1em] text-ink/30">
                {diagnosis.steps.length} pasos
              </p>
            </div>

            <ol className="mt-2 border-t border-line">
              {diagnosis.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-3 border-b border-line py-3"
                >
                  <span className="font-mono text-[9px] text-ink/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-medium leading-snug">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-ink/55">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 border-t border-line pt-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/45">
                  Plan de la app
                </p>
                <p className="font-mono text-[7px] text-ink/30">
                  3 meses gratis con la reserva
                </p>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-px border border-line bg-line p-px">
                <button
                  type="button"
                  aria-pressed={!premium}
                  onClick={() => setPremium(false)}
                  className={cn(
                    "py-2 font-mono text-[8.5px] uppercase tracking-[0.12em] transition-colors",
                    premium
                      ? "bg-paper text-ink/45 hover:text-ink"
                      : "bg-ink text-paper",
                  )}
                >
                  Gratis
                </button>
                <button
                  type="button"
                  aria-pressed={premium}
                  onClick={() => setPremium(true)}
                  className={cn(
                    "py-2 font-mono text-[8.5px] uppercase tracking-[0.12em] transition-colors",
                    premium
                      ? "bg-ink text-paper"
                      : "bg-paper text-ink/45 hover:text-ink",
                  )}
                >
                  Premium
                </button>
              </div>
              <p className="mt-2 text-[9.5px] leading-relaxed text-ink/45">
                {premium
                  ? "Premium activo con 3 meses incluidos: varias macetas, historial de 30 días y avisos del tiempo."
                  : "Plan gratuito: una maceta, diagnóstico base e historial de 7 días."}
              </p>
            </div>

            {premium ? (
              <>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/45">
                    Macetas conectadas
                  </p>
                  <span className="font-mono text-[7px] text-ink/30">3 de 5</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {otherPots.map((pot, index) => (
                    <span
                      key={pot}
                      className={cn(
                        "inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[8px]",
                        index === 0
                          ? "border-ink/35 bg-surface text-ink"
                          : "border-line text-ink/45",
                      )}
                    >
                      <span
                        className={cn(
                          "h-1 w-1 rounded-full",
                          index === 0 ? "bg-sprout" : "bg-ink/20",
                        )}
                      />
                      {pot}
                    </span>
                  ))}
                </div>

                <div className="mt-4 border border-line p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/45">
                      Humedad · 30 días
                    </p>
                    <p className="font-mono text-[7px] text-ink/25">objetivo</p>
                  </div>
                  <div className="mt-2">
                    <HistoryChart
                      values={history}
                      range={moistureRange}
                      daysLabel="30"
                    />
                  </div>
                </div>

                <div className="mt-3 border border-line bg-surface/60 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/50">
                    <CloudSun className="h-3 w-3" strokeWidth={1.5} />
                    Alerta climática
                  </p>
                  <p className="mt-1.5 text-[10.5px] leading-relaxed text-ink/60">
                    {climateMessage(reading, species)}
                  </p>
                </div>

                <div className="mt-3 border border-line p-3">
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/45">
                    Sustrato y abono
                  </p>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-ink/60">
                    <span className="text-ink">Mezcla. </span>
                    {substrateMessage}
                  </p>
                  <p className="mt-1.5 text-[10.5px] leading-relaxed text-ink/60">
                    <span className="text-ink">Abono. </span>
                    {species.feeding}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="mt-4 border border-line p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/45">
                      Humedad · 7 días
                    </p>
                    <span className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.06em] text-ink/30">
                      <Lock className="h-2.5 w-2.5" strokeWidth={1.5} />
                      Básico
                    </span>
                  </div>
                  <div className="mt-2">
                    <HistoryChart
                      values={history}
                      range={moistureRange}
                      daysLabel="7"
                    />
                  </div>
                </div>

                <div className="mt-3 border border-line bg-surface/70 p-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/45">
                    Premium
                  </p>
                  <p className="mt-2 font-serif text-lg leading-tight">
                    Historial de 30 días, avisos del tiempo y varias macetas.
                  </p>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-ink/55">
                    Tu reserva incluye 3 meses. Después, 2,99 €/mes o 24,99
                    €/año. Se cancela cuando quieras.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPremium(true)}
                    className="mt-3 w-full border border-ink px-3 py-2.5 font-mono text-[8px] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
                  >
                    Probar Premium en esta demo
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
