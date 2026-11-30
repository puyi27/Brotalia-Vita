import { cn } from "@/lib/utils";

interface BrotaliaLogoProps {
  className?: string;
  tone?: "ink" | "paper";
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}

const markSizes = {
  sm: "h-7",
  md: "h-9",
  lg: "h-12",
};

const wordSizes = {
  sm: "text-[1.3rem]",
  md: "text-[1.6rem]",
  lg: "text-[2.15rem]",
};

export function BrotaliaLogo({
  className,
  tone = "ink",
  size = "md",
  showWordmark = true,
}: BrotaliaLogoProps) {
  const ink = tone === "ink" ? "#153B27" : "#F6F4EF";
  const leaf = "#4E9A3B";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 48 40"
        className={cn("w-auto shrink-0", markSizes[size])}
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M7 25H37C37 33.284 30.284 40 22 40C13.716 40 7 33.284 7 25Z"
          fill={ink}
        />
        <path
          d="M22 17C16.5 15.5 11.5 11 10.5 5.5C16.5 6 21 10.5 22 17Z"
          fill={leaf}
        />
        <path
          d="M22 14.5C26 12 29.5 8.5 30.5 4.5C25.5 4.5 22.5 8 22 14.5Z"
          fill={leaf}
          fillOpacity="0.72"
        />
        <path
          d="M22 8V34"
          stroke={ink}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="22" cy="6.4" r="2.1" fill={leaf} stroke={ink} strokeWidth="0.8" />
        <path
          d="M32 12.5C34 14 34 16.5 32 18"
          stroke={ink}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M35.5 9.5C38.5 12 38.5 18.5 35.5 21"
          stroke={ink}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
      {showWordmark ? (
        <span
          className={cn(
            "font-serif leading-none tracking-[-0.02em]",
            wordSizes[size],
            tone === "ink" ? "text-ink" : "text-paper",
          )}
        >
          Brotalia
        </span>
      ) : null}
    </span>
  );
}
