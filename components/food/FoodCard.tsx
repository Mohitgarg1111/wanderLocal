import { Tag } from "@/components/ui/Tag";
import type { FoodSpot } from "@/types";

interface FoodCardProps {
  spot: FoodSpot;
  destinationName?: string;
}

export function FoodCard({ spot, destinationName }: FoodCardProps) {
  return (
    <article className="bg-white rounded-2xl p-5 border border-brand-200 hover:shadow-md transition-shadow duration-300 flex flex-col gap-3">
      {destinationName && (
        <p className="text-[11px] font-bold uppercase tracking-widest text-amber-primary">
          {destinationName}
        </p>
      )}

      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-[16px] text-forest leading-tight">
            {spot.name}
          </h3>
          <p className="text-[11px] text-stone-soft mt-0.5">{spot.type}</p>
        </div>
        <span className="text-sm font-bold text-amber-primary flex-shrink-0">
          ⭐ {spot.rating}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {spot.tags.map((t) => (
          <Tag key={t} label={t} />
        ))}
      </div>

      <p className="text-sm text-forest/80">🍽 {spot.speciality}</p>

      <div className="flex flex-wrap gap-4 text-[12px] text-stone-soft">
        <span>💰 {spot.priceRange}</span>
        <span>🕐 {spot.timings}</span>
      </div>

      <p className="text-[12px] text-stone-muted italic leading-relaxed pt-2 border-t border-brand-100">
        {spot.note}
      </p>
    </article>
  );
}
