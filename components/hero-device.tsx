import { formatInteger } from "@/lib/format";
import type { Diagnosis } from "@/lib/types";

const perlite = [
  [135, 409, 2.4],
  [160, 421, 1.8],
  [190, 404, 2.1],
  [216, 423, 1.6],
  [247, 408, 2.4],
  [272, 420, 1.9],
  [300, 409, 2.2],
  [325, 421, 1.7],
  [345, 407, 2],
  [174, 412, 1.5],
  [257, 415, 1.4],
  [313, 402, 1.6],
  [121, 416, 1.5],
] as const;

const bark = [
  [144, 416, -20],
  [184, 413, 15],
  [229, 402, -8],
  [280, 424, 28],
  [304, 414, -25],
  [339, 415, 12],
  [205, 411, 40],
  [264, 404, 5],
] as const;

export function HeroDevice({ diagnosis }: { diagnosis: Diagnosis }) {
  const humidity = formatInteger(diagnosis.oled.humidity);
  const micro = diagnosis.oled.micro;

  return (
    <svg
      viewBox="0 0 520 660"
      role="img"
      aria-label={`Brotalia Vita clavada en una maceta de monstera. Pantalla encendida con humedad ${humidity} por ciento y la orden ${diagnosis.oled.action.toLowerCase()}.`}
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="hero-pot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#DCD4C4" />
          <stop offset="0.42" stopColor="#F0EADE" />
          <stop offset="1" stopColor="#CEC5B2" />
        </linearGradient>
        <linearGradient id="hero-probe" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D6CEBD" />
          <stop offset="0.16" stopColor="#EFEADC" />
          <stop offset="0.72" stopColor="#E4DDCC" />
          <stop offset="1" stopColor="#CBC1AE" />
        </linearGradient>
        <filter id="hero-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <g className="font-mono" fill="#153B27" opacity="0.35">
        <text x="16" y="24" fontSize="7" letterSpacing="1.6">
          FIG. 01 — SONDA DE SUSTRATO
        </text>
        <text x="504" y="24" fontSize="7" letterSpacing="1.6" textAnchor="end">
          EDICIÓN PILOTO 001
        </text>
        <line x1="16" y1="34" x2="44" y2="34" stroke="#153B27" strokeWidth="0.7" />
        <line x1="476" y1="34" x2="504" y2="34" stroke="#153B27" strokeWidth="0.7" />
      </g>

      <ellipse
        cx="230"
        cy="598"
        rx="170"
        ry="16"
        fill="#153B27"
        opacity="0.13"
        filter="url(#hero-blur)"
      />

      <path
        d="M206 420C202 370 180 318 154 272"
        stroke="#2B5C3D"
        strokeWidth="3.2"
        fill="none"
      />
      <path
        d="M238 420C268 372 292 330 306 292"
        stroke="#2B5C3D"
        strokeWidth="2.8"
        fill="none"
      />
      <path
        d="M192 420C168 396 144 374 126 358"
        stroke="#2B5C3D"
        strokeWidth="2.2"
        fill="none"
      />

      <g transform="translate(154 272) rotate(-18)">
        <path
          d="M0 0C-28 -44 -82 -48 -98 -10C-114 30 -70 74 -18 66C16 61 24 28 0 0Z"
          fill="#1E4D33"
        />
        <path
          d="M2 4C-20 -18 -54 -28 -80 -18"
          stroke="#4E9A3B"
          strokeWidth="1.4"
          opacity="0.4"
          fill="none"
        />
        <path
          d="M0 26C-26 34 -54 54 -66 70"
          stroke="#4E9A3B"
          strokeWidth="1.2"
          opacity="0.26"
          fill="none"
        />
        <path d="M-98 -8L-68 -12" stroke="#F6F4EF" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M-95 22L-64 15" stroke="#F6F4EF" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M-68 59L-48 41" stroke="#F6F4EF" strokeWidth="4" strokeLinecap="round" />
        <path d="M-20 66L-19 46" stroke="#F6F4EF" strokeWidth="4" strokeLinecap="round" />
      </g>

      <g transform="translate(306 292) rotate(20) scale(0.82)">
        <path
          d="M0 0C-22 -40 -66 -50 -86 -16C-104 16 -64 56 -22 52C10 49 18 24 0 0Z"
          fill="#245B3A"
        />
        <path
          d="M-4 2C-26 -14 -50 -20 -70 -12"
          stroke="#4E9A3B"
          strokeWidth="1.4"
          opacity="0.35"
          fill="none"
        />
        <path d="M-86 -12L-58 -14" stroke="#F6F4EF" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M-78 26L-52 18" stroke="#F6F4EF" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M-44 50L-38 32" stroke="#F6F4EF" strokeWidth="3.8" strokeLinecap="round" />
      </g>

      <g transform="translate(126 358) rotate(-42) scale(0.52)">
        <path
          d="M0 0C-24 -40 -70 -46 -86 -8C-100 28 -58 62 -18 56C12 52 18 24 0 0Z"
          fill="#2C6B43"
        />
        <path
          d="M-4 4C-24 -14 -52 -20 -72 -10"
          stroke="#4E9A3B"
          strokeWidth="1.8"
          opacity="0.35"
          fill="none"
        />
      </g>

      <path
        d="M80 420C84 478 93 540 101 567C150 592 310 592 359 567C367 540 376 478 380 420Z"
        fill="url(#hero-pot)"
        stroke="#C8BFAD"
        strokeWidth="1"
      />
      <path
        d="M92 448C98 500 104 536 112 558"
        stroke="#F6F4EF"
        strokeWidth="2"
        opacity="0.35"
        fill="none"
      />

      <ellipse
        cx="230"
        cy="417"
        rx="150"
        ry="35"
        fill="#E7E0D1"
        stroke="#C8BFAD"
        strokeWidth="1"
      />
      <ellipse cx="230" cy="413" rx="134" ry="27" fill="#46362A" />
      <ellipse cx="230" cy="410" rx="118" ry="20" fill="#4E3C2D" opacity="0.7" />
      <path
        d="M86 414C98 430 158 442 230 442C302 442 362 430 374 414"
        stroke="#F6F4EF"
        strokeWidth="1.6"
        opacity="0.4"
        fill="none"
      />

      {perlite.map(([cx, cy, radius]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={radius}
          fill="#E7E0D1"
          opacity="0.85"
        />
      ))}
      {bark.map(([x, y, rotation]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="10"
          height="3.2"
          rx="1.5"
          fill="#6E5A41"
          transform={`rotate(${rotation} ${x} ${y})`}
        />
      ))}

      <ellipse
        cx="336"
        cy="426"
        rx="58"
        ry="9"
        fill="#153B27"
        opacity="0.18"
        filter="url(#hero-blur)"
      />

      <g transform="rotate(-3 334 380)">
        <rect
          x="280"
          y="238"
          width="108"
          height="200"
          rx="17"
          fill="url(#hero-probe)"
          stroke="#C3B9A7"
          strokeWidth="1"
        />
        <rect
          x="283"
          y="244"
          width="3"
          height="188"
          rx="1.5"
          fill="#F9F6EE"
          opacity="0.45"
        />
        <path
          d="M280 255C280 245.6 287.6 238 297 238H371C380.4 238 388 245.6 388 255V286H280Z"
          fill="#153B27"
        />
        <text
          x="294"
          y="264"
          className="font-mono"
          fontSize="7.5"
          letterSpacing="2"
          fill="#E6EFE9"
          opacity="0.65"
        >
          VITA
        </text>
        <g stroke="#E6EFE9" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.55">
          <path d="M352 257C355 259 355 265 352 267" />
          <path d="M358 254C363 258 363 266 358 270" />
        </g>
        <circle cx="374" cy="262" r="6.5" fill="#4E9A3B" opacity="0.16" />
        <circle cx="374" cy="262" r="3" fill="#7FD25F" />

        <rect
          x="290"
          y="298"
          width="88"
          height="110"
          rx="6"
          fill="#0A0C0B"
          stroke="#3B403C"
          strokeWidth="1"
        />
        <rect x="294" y="302" width="80" height="102" rx="3" fill="#121413" />

        <g className="font-mono" fill="#E6EFE9">
          <text x="300" y="314" fontSize="4.8" letterSpacing="1.1" opacity="0.38">
            BROTALIA VITA
          </text>
          <rect x="355" y="309" width="10" height="4" rx="0.6" stroke="#E6EFE9" strokeWidth="0.6" fill="none" opacity="0.45" />
          <rect x="366" y="310.4" width="1.4" height="1.2" fill="#E6EFE9" opacity="0.45" />
          <rect x="357" y="310.2" width="5.6" height="2.6" fill="#E6EFE9" opacity="0.4" />

          <text x="300" y="330" fontSize="8.5" letterSpacing="0.6" opacity="0.62">
            {diagnosis.oled.species}
          </text>
          <circle cx="366" cy="325.5" r="2.4" fill="#E6EFE9" opacity="0.7" />

          <text x="300" y="354" fontSize="21" letterSpacing="-0.5" opacity="0.94">
            {humidity}
          </text>
          <text x="344" y="354" fontSize="9" opacity="0.55">
            %
          </text>
          <text x="300" y="362" fontSize="4.8" letterSpacing="1.2" opacity="0.35">
            HUMEDAD
          </text>

          <line x1="300" y1="368" x2="368" y2="368" stroke="#E6EFE9" opacity="0.16" />

          <text x="300" y="381" fontSize="7.5" letterSpacing="0.2" opacity="0.92">
            {diagnosis.oled.action}
          </text>
          <text x="300" y="393" fontSize="5.2" letterSpacing="0.2" opacity="0.45">
            {micro}
          </text>
        </g>

        <line x1="300" y1="414" x2="368" y2="414" stroke="#C6BCAA" strokeWidth="1" opacity="0.8" />
        <line x1="310" y1="421" x2="330" y2="421" stroke="#153B27" strokeWidth="1" opacity="0.18" />
        <line x1="338" y1="421" x2="366" y2="421" stroke="#153B27" strokeWidth="1" opacity="0.18" />
      </g>

      <ellipse cx="334" cy="426" rx="56" ry="16" fill="#46362A" />
      <circle cx="312" cy="424" r="1.7" fill="#E7E0D1" opacity="0.8" />
      <circle cx="349" cy="429" r="1.5" fill="#E7E0D1" opacity="0.7" />
      <circle cx="330" cy="433" r="1.2" fill="#E7E0D1" opacity="0.6" />

      <g className="font-mono" fill="#153B27" opacity="0.35">
        <line x1="80" y1="625" x2="380" y2="625" stroke="#153B27" strokeWidth="0.7" />
        <line x1="80" y1="619" x2="80" y2="631" stroke="#153B27" strokeWidth="0.7" />
        <line x1="380" y1="619" x2="380" y2="631" stroke="#153B27" strokeWidth="0.7" />
        <text x="230" y="644" fontSize="7" letterSpacing="1.5" textAnchor="middle">
          Ø 22 CM · MACETA DE 3 L
        </text>
      </g>

      <g className="font-mono" fill="#153B27" opacity="0.28">
        <text x="16" y="644" fontSize="6.5" letterSpacing="1.2">
          SONDA CAPACITIVA
        </text>
        <text x="504" y="644" fontSize="6.5" letterSpacing="1.2" textAnchor="end">
          OLED 0,96"
        </text>
      </g>
    </svg>
  );
}
