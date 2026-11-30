"use client";

import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import { DeviceOled } from "@/components/simulator/device-oled";
import { PhoneApp } from "@/components/simulator/phone-app";
import { SensorControls } from "@/components/simulator/sensor-controls";
import {
  randomReading,
  speciesById,
  speciesList,
  substrateById,
  substrateList,
} from "@/lib/botanical-data";
import { buildPreset, diagnose } from "@/lib/diagnosis-engine";
import { formatRange } from "@/lib/format";
import type {
  PresetId,
  SensorKey,
  SensorReading,
  SpeciesId,
  SubstrateId,
} from "@/lib/types";

export function Simulator() {
  const [speciesId, setSpeciesId] = useState<SpeciesId>("monstera");
  const [substrateId, setSubstrateId] = useState<SubstrateId>("aroides");
  const [reading, setReading] = useState<SensorReading>(() =>
    buildPreset("monstera", "aroides", "optimal"),
  );

  const species = speciesById[speciesId];
  const substrate = substrateById[substrateId];

  const diagnosis = useMemo(
    () => diagnose(speciesId, substrateId, reading),
    [speciesId, substrateId, reading],
  );

  const retentionLabel =
    substrate.retention >= 1.2
      ? "retiene mucho"
      : substrate.retention >= 0.95
        ? "retiene medio"
        : "drena rápido";

  const updateReading = (key: SensorKey, value: number) => {
    setReading((current) => ({ ...current, [key]: value }));
  };

  const applyPreset = (preset: PresetId) => {
    setReading(buildPreset(speciesId, substrateId, preset));
  };

  return (
    <div className="border border-line bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
          Banco de pruebas · ESP32 / BLE
        </p>
        <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/45">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-sprout" />
          Lectura en directo
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
        <div className="min-w-0 p-5 sm:p-7 lg:p-8">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label htmlFor="species-select" className="eyebrow block">
                Especie
              </label>
              <div className="relative mt-1.5">
                <select
                  id="species-select"
                  value={speciesId}
                  onChange={(event) =>
                    setSpeciesId(event.target.value as SpeciesId)
                  }
                  className="w-full appearance-none border border-line bg-paper px-3 py-2.5 pr-9 text-[13px] text-ink transition-colors focus:border-ink focus:outline-none"
                >
                  {speciesList.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/40"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-1.5 font-mono text-[8px] uppercase leading-relaxed tracking-[0.06em] text-ink/35">
                {species.light} · maceta {species.potDiameterCm} cm · pH{" "}
                {formatRange(species.ideal.ph)}
              </p>
            </div>

            <div>
              <label htmlFor="substrate-select" className="eyebrow block">
                Sustrato
              </label>
              <div className="relative mt-1.5">
                <select
                  id="substrate-select"
                  value={substrateId}
                  onChange={(event) =>
                    setSubstrateId(event.target.value as SubstrateId)
                  }
                  className="w-full appearance-none border border-line bg-paper px-3 py-2.5 pr-9 text-[13px] text-ink transition-colors focus:border-ink focus:outline-none"
                >
                  {substrateList.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/40"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-1.5 font-mono text-[8px] uppercase leading-relaxed tracking-[0.06em] text-ink/35">
                {retentionLabel} · objetivo{" "}
                {formatRange(diagnosis.targets.moisture, "%")}
              </p>
            </div>
          </div>

          <p className="mt-3 text-[10px] leading-relaxed text-ink/40">
            Al cambiar la especie o la mezcla, los rangos se recalculan. La
            lectura del sensor se mantiene para que compares.
          </p>

          <div className="mt-6 border border-line bg-surface/40 px-4 py-6 sm:px-6">
            <div className="mb-5 flex items-center justify-between px-1 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
              <span>Pantalla integrada</span>
              <span>ESP32 · 3,3 V</span>
            </div>
            <DeviceOled diagnosis={diagnosis} substrateLabel={substrate.name} />
          </div>

          <SensorControls
            reading={reading}
            metrics={diagnosis.metrics}
            onChange={updateReading}
            onRandom={() => setReading(randomReading())}
            onPreset={applyPreset}
          />
        </div>

        <div className="min-w-0 border-t border-line bg-surface/50 p-5 sm:p-7 lg:border-l lg:border-t-0 lg:p-8">
          <PhoneApp
            diagnosis={diagnosis}
            reading={reading}
            species={species}
            substrate={substrate}
          />
          <p className="mt-4 text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-ink/30">
            Desliza dentro del teléfono · misma lectura por BLE
          </p>
        </div>
      </div>
    </div>
  );
}
