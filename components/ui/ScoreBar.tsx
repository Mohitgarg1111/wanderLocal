interface ScoreBarProps {
  value: number;
  max?: number;
  color: string;
  label?: string;
}

export function ScoreBar({ value, max = 10, color, label }: ScoreBarProps) {
  const pct = Math.round((value / max) * 100);

  return (
    <div className="flex items-center gap-2.5">
      <div className="flex-1 h-[4px] bg-brand-200 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      {label && (
        <span
          className="text-[11px] font-semibold min-w-[24px]"
          style={{ color }}
        >
          {value}
        </span>
      )}
    </div>
  );
}
