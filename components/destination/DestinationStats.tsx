import type { Destination } from "@/types";

interface Props {
  destination: Destination;
}

export function DestinationStats({ destination: d }: Props) {
  const stats = [
    { label: "Best Time", value: d.bestTime },
    { label: "Budget / Day", value: d.budgetEstimate.split("–")[0].trim() + "+" },
    { label: "From Delhi", value: d.distanceFromDelhi },
    { label: "Altitude", value: d.altitude },
  ];

  return (
    <div className="bg-white rounded-2xl px-7 py-6 border border-brand-200 grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((s) => (
        <div key={s.label}>
          <p className="text-[11px] font-bold uppercase tracking-widest text-stone-hint mb-1.5">
            {s.label}
          </p>
          <p className="text-[15px] font-semibold text-forest leading-snug">
            {s.value}
          </p>
        </div>
      ))}
    </div>
  );
}
