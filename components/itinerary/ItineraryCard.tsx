import type { Itinerary } from "@/types";
import { destinations } from "@/data";

interface ItineraryCardProps {
  itinerary: Itinerary;
}

export function ItineraryCard({ itinerary: itin }: ItineraryCardProps) {
  const dest = destinations.find((d) => d.id === itin.destinationId);

  return (
    <article className="rounded-2xl overflow-hidden border border-brand-200 bg-white shadow-sm">
      {/* Header */}
      <div className="bg-brand-100 px-7 py-6 border-b border-brand-200">
        <p className="text-[11px] font-bold uppercase tracking-widest text-amber-primary mb-1">
          {dest?.name ?? itin.destinationId}
        </p>
        <h2 className="font-serif text-2xl text-forest font-bold leading-tight mb-1">
          {itin.title}
        </h2>
        <p className="text-[13px] text-stone-soft">
          {itin.duration} · {itin.style}
        </p>
      </div>

      {/* Days */}
      <div className="p-7 flex flex-col gap-8">
        {itin.days.map((day, i) => (
          <div key={day.day} className="grid grid-cols-[56px_1fr] gap-5">
            {/* Day circle + connector */}
            <div className="flex flex-col items-center pt-1">
              <div className="w-11 h-11 rounded-full bg-amber-primary text-white flex items-center justify-center font-serif text-base font-bold flex-shrink-0">
                {day.day}
              </div>
              {i < itin.days.length - 1 && (
                <div className="w-px flex-1 mt-2 bg-brand-200" />
              )}
            </div>

            {/* Content */}
            <div>
              <h3 className="font-semibold text-[15px] text-forest mb-3 mt-1.5">
                Day {day.day}: {day.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {day.activities.map((activity, j) => (
                  <li key={j} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-primary flex-shrink-0 mt-[7px]" />
                    <span className="text-[14px] text-stone-muted leading-relaxed">
                      {activity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
