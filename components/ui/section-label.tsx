import { cn } from "@/lib/utils";

interface SectionLabelProps {
  index: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ index, children, className }: SectionLabelProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", className)}>
      <span className="text-ink/35">{index}</span>
      <span aria-hidden="true" className="h-px w-7 bg-line" />
      <span>{children}</span>
    </p>
  );
}
