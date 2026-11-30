"use client";

import {
  Droplets,
  FlaskConical,
  Leaf,
  Shuffle,
  Thermometer,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { sensorBounds, presets } from "@/lib/botanical-data";
import { formatDecimal } from "@/lib/format";
import type {
  DiagnosisMetric,
  MetricState,
  PresetId,
  SensorKey,
  SensorReading,
} from "@/lib/types";
import { cn } from "@/lib/utils";

interface SliderRowProps {
  icon: LucideIcon;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  ideal: string;
  state: MetricState;
  onChange: (value: number) => void;
}

const stateLabels: Record<MetricState, string> = {
  low: "Bajo",
  ideal: "En rango",
  high: "Alto",
};

function SliderRow({
  icon: Icon,
  label,
  value,
  display,
  min,
  max,
  step,
  ideal,
  state,
  onChange,
}: SliderRowProps) {
  const fill = ((value - min) / (max - min)) * 100;
  const accent = state === "ideal" ? "#153B27" : "#B85A3A";

  return (
    <div className="py-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <label className="flex items-center gap-2 text-[13px] text-ink/75">
          <Icon className="h-3.5 w-3.5 text-ink/40" strokeWidth={1.5} />
          {label}
        </label>
        <span className="font-mono text-[13px] text-ink">{display}</span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={label}
        aria-valuetext={display}
        className="sensor-range mt-2.5"
        style={
          {
            "--range-fill": `${fill}%`,
            "--range-accent": accent,
          } as CSSProperties
        }
      />

      <div className="flex justify-between font-mono text-[8px] uppercase tracking-[0.1em]">
        <span className="text-ink/35">Ideal {ideal}</span>
        <span
          className={cn(
            state === "ideal" ? "text-ink/35" : "text-clay",
          )}
        >
          {stateLabels[state]}
        </span>
      </div>
    </div>
  );
}

interface SensorControlsProps {
  reading: SensorReading;
  metrics: DiagnosisMetric[];
  onChange: (key: SensorKey, value: number) => void;
  onRandom: () => void;
  onPreset: (preset: PresetId) => void;
}

export function SensorControls({
  reading,
  metrics,
  onChange,
  onRandom,
  onPreset,
}: SensorControlsProps) {
  const stateFor = (key: SensorKey) =>
    metrics.find((metric) => metric.key === key)?.state ?? "ideal";
  const idealFor = (key: SensorKey) =>
    metrics.find((metric) => metric.key === key)?.ideal ?? "";

  return (
    <div className="mt-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
          Lectura del sensor
        </p>
        <button
          type="button"
          onClick={onRandom}
          className="inline-flex items-center gap-1.5 border border-line px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/60 transition-colors hover:border-ink hover:text-ink"
        >
          <Shuffle className="h-3 w-3" strokeWidth={1.5} />
          Simular lectura aleatoria
        </button>
      </div>

      <div className="mt-2 divide-y divide-line border-y border-line">
        <SliderRow
          icon={Droplets}
          label="Humedad"
          value={reading.moisture}
          display={`${Math.round(reading.moisture)} %`}
          min={sensorBounds.moisture.min}
          max={sensorBounds.moisture.max}
          step={sensorBounds.moisture.step}
          ideal={idealFor("moisture")}
          state={stateFor("moisture")}
          onChange={(value) => onChange("moisture", value)}
        />
        <SliderRow
          icon={FlaskConical}
          label="pH"
          value={reading.ph}
          display={formatDecimal(reading.ph)}
          min={sensorBounds.ph.min}
          max={sensorBounds.ph.max}
          step={sensorBounds.ph.step}
          ideal={idealFor("ph")}
          state={stateFor("ph")}
          onChange={(value) => onChange("ph", value)}
        />
        <SliderRow
          icon={Leaf}
          label="Nutrientes"
          value={reading.ec}
          display={`${Math.round(reading.ec)} µS/cm`}
          min={sensorBounds.ec.min}
          max={sensorBounds.ec.max}
          step={sensorBounds.ec.step}
          ideal={idealFor("ec")}
          state={stateFor("ec")}
          onChange={(value) => onChange("ec", value)}
        />
        <SliderRow
          icon={Thermometer}
          label="Temperatura"
          value={reading.temperature}
          display={`${formatDecimal(reading.temperature)} °C`}
          min={sensorBounds.temperature.min}
          max={sensorBounds.temperature.max}
          step={sensorBounds.temperature.step}
          ideal={idealFor("temperature")}
          state={stateFor("temperature")}
          onChange={(value) => onChange("temperature", value)}
        />
      </div>

      <div className="mt-4">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/35">
          Presets rápidos
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onPreset(preset.id)}
              className="border border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.08em] text-ink/60 transition-colors hover:border-ink hover:bg-paper hover:text-ink"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
