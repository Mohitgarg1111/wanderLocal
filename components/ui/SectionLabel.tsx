import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}

export function SectionLabel({
  children,
  light = false,
  className,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "text-[11px] uppercase tracking-[0.2em] font-bold mb-3",
        light ? "text-amber-primary/80" : "text-amber-primary",
        className
      )}
    >
      ✦ {children}
    </p>
  );
}
