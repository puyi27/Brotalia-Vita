import {
  AlertTriangle,
  BatteryMedium,
  CheckCircle2,
  Droplets,
  FlaskConical,
  Snowflake,
  Thermometer,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import type { Diagnosis, DiagnosisKind } from "@/lib/types";

const icons: Record<DiagnosisKind, LucideIcon> = {
  optimal: CheckCircle2,
  dry: Droplets,
  "critical-dry": AlertTriangle,
  wet: Droplets,
  saturated: AlertTriangle,
  "ph-low": FlaskConical,
  "ph-high": FlaskConical,
  "nutrients-low": FlaskConical,
  "nutrients-high": FlaskConical,
  hot: Thermometer,
  cold: Snowflake,
};

export function DeviceOled({
  diagnosis,
  substrateLabel,
}: {
  diagnosis: Diagnosis;
  substrateLabel: string;
}) {
  const Icon = icons[diagnosis.kind];

  return (
    <div className="mx-auto w-full max-w-[312px]">
      <div className="relative overflow-hidden rounded-[30px] border border-[#C9C0AE] bg-[#E9E4D7] p-3.5 pb-4 shadow-[0_26px_50px_-30px_rgba(21,59,39,0.6)]">
        <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[repeating-linear-gradient(0deg,rgba(21,59,39,0.05)_0px,rgba(21,59,39,0.05)_1px,transparent_1px,transparent_3px)] opacity-60" />

        <div className="relative flex items-center justify-between rounded-[20px] bg-ink px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#7FD25F] shadow-[0_0_7px_rgba(127,210,95,0.9)]" />
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-phosphor/65">
              VITA · BLE
            </span>
          </div>
          <Wifi className="h-3 w-3 text-phosphor/45" strokeWidth={1.5} />
        </div>

        <div className="relative mt-3.5 rounded-[8px] bg-screen p-4 shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)]">
          <div className="pointer-events-none absolute inset-0 rounded-[8px] bg-[repeating-linear-gradient(0deg,rgba(230,239,233,0.2)_0px,transparent_1px,transparent_3px)] opacity-30" />

          <div className="relative">
            <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-phosphor/40">
              <span>BROTALIA VITA</span>
              <span className="flex items-center gap-1">
                <BatteryMedium className="h-3 w-3" strokeWidth={1.4} />
                84%
              </span>
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.16em] text-phosphor/60">
                {diagnosis.oled.species}
              </span>
              <Icon className="h-3.5 w-3.5 text-phosphor/70" strokeWidth={1.5} />
            </div>

            <div className="mt-1 flex items-baseline gap-1.5">
              <span
                className="font-mono text-[38px] leading-none text-phosphor"
                style={{ textShadow: "0 0 12px rgba(230,239,233,0.16)" }}
              >
                {diagnosis.oled.humidity}
              </span>
              <span className="font-mono text-sm text-phosphor/55">%</span>
            </div>
            <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.2em] text-phosphor/30">
              Humedad del sustrato
            </p>

            <div className="mt-3 border-t border-phosphor/15 pt-2.5">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-phosphor">
                <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                {diagnosis.oled.action}
              </p>
              <p className="mt-1.5 font-mono text-[8px] tracking-[0.04em] text-phosphor/45">
                {diagnosis.oled.micro}
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-3.5 flex items-center justify-between px-1">
          <span className="font-mono text-[6.5px] uppercase tracking-[0.18em] text-ink/35">
            Edición piloto 001
          </span>
          <span className="h-1.5 w-7 rounded-full bg-ink/15" />
        </div>
      </div>

      <div className="mt-2.5 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-ink/35">
        <span>Carcasa estanca · {substrateLabel}</span>
        <span>OLED 0,96&quot;</span>
      </div>
    </div>
  );
}
