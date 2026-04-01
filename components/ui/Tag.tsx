import { cn } from "@/lib/utils";

interface TagProps {
  label: string;
  size?: "sm" | "md";
  variant?: "default" | "amber" | "green" | "subtle";
  className?: string;
}

const variantMap = {
  default: "bg-brand-100 text-stone-muted border-brand-300",
  amber: "bg-amber-primary/10 text-amber-dark border-amber-primary/20",
  green: "bg-emerald-50 text-emerald-800 border-emerald-200",
  subtle: "bg-white/90 text-stone-muted border-transparent",
};

export function Tag({
  label,
  size = "sm",
  variant = "default",
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full font-semibold border tracking-wide whitespace-nowrap",
        size === "sm" ? "text-[10px] px-2.5 py-0.5" : "text-xs px-3 py-1",
        variantMap[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
