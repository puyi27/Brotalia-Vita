import type { Range } from "@/lib/types";

const W = 300;
const H = 104;
const PAD_X = 2;
const PAD_Y = 10;

interface Point {
  x: number;
  y: number;
}

function toY(value: number) {
  return H - PAD_Y - (Math.min(Math.max(value, 0), 100) / 100) * (H - PAD_Y * 2);
}

function toPath(points: Point[]): string {
  if (points.length < 2) return "";

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = points[index - 1] ?? points[index];
    const current = points[index];
    const next = points[index + 1];
    const after = points[index + 2] ?? next;

    const cp1x = current.x + (next.x - previous.x) / 6;
    const cp1y = current.y + (next.y - previous.y) / 6;
    const cp2x = next.x - (after.x - current.x) / 6;
    const cp2y = next.y - (after.y - current.y) / 6;

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(
      2,
    )} ${cp2y.toFixed(2)}, ${next.x.toFixed(2)} ${next.y.toFixed(2)}`;
  }

  return path;
}

export function HistoryChart({
  values,
  range,
  daysLabel,
}: {
  values: number[];
  range: Range;
  daysLabel: string;
}) {
  const points = values.map((value, index) => ({
    x: PAD_X + (index / Math.max(1, values.length - 1)) * (W - PAD_X * 2),
    y: toY(value),
  }));

  const line = toPath(points);
  const area =
    points.length > 1
      ? `${line} L ${points[points.length - 1].x.toFixed(2)} ${H - PAD_Y} L ${points[0].x.toFixed(2)} ${H - PAD_Y} Z`
      : "";
  const last = points[points.length - 1];
  const bandTop = toY(range.max);
  const bandBottom = toY(range.min);

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Evolución de la humedad en los últimos ${daysLabel} días. Objetivo entre ${range.min} y ${range.max} por ciento.`}
      >
        <rect
          x={PAD_X}
          y={bandTop}
          width={W - PAD_X * 2}
          height={Math.max(1, bandBottom - bandTop)}
          fill="#D8D3C8"
          opacity="0.45"
        />

        {[25, 50, 75].map((value) => (
          <line
            key={value}
            x1={PAD_X}
            x2={W - PAD_X}
            y1={toY(value)}
            y2={toY(value)}
            stroke="#D8D3C8"
            strokeWidth="0.6"
            opacity="0.7"
          />
        ))}

        {area ? <path d={area} fill="#153B27" opacity="0.06" /> : null}
        {line ? (
          <path
            d={line}
            fill="none"
            stroke="#153B27"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}

        {last ? (
          <>
            <circle cx={last.x} cy={last.y} r="3.4" fill="#F6F4EF" stroke="#153B27" strokeWidth="1.3" />
            <circle cx={last.x} cy={last.y} r="1.2" fill="#153B27" />
          </>
        ) : null}
      </svg>

      <div className="mt-1 flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.1em] text-ink/35">
        <span>hace {daysLabel} d</span>
        <span>
          {range.min}–{range.max} % objetivo
        </span>
        <span>hoy</span>
      </div>
    </div>
  );
}
