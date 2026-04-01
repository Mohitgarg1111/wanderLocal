import type { Metadata } from "next";
import Link from "next/link";
import { foodSpots, destinations } from "@/data";
import { FoodCard } from "@/components/food/FoodCard";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Food Discovery — Eat where locals eat",
  description:
    "No tourist menus. Just the dhabas and home kitchens worth seeking out in Himachal's hidden valleys.",
};

export default function FoodPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Page hero */}
      <div className="bg-[#1a1309] py-14 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel light>Local Food</SectionLabel>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-2 mb-4 tracking-tight">
            Eat where locals eat
          </h1>
          <p className="text-[15px] text-brand-300 leading-relaxed max-w-xl">
            No tourist menus. No TripAdvisor top 10. Just the dhabas and home
            kitchens worth seeking out.
          </p>
        </div>
      </div>

      {/* Food grouped by destination */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12">
        {destinations.map((dest) => {
          const spots = foodSpots.filter(
            (f) => f.destinationId === dest.id
          );
          if (spots.length === 0) return null;
          return (
            <section key={dest.id} className="mb-14">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-amber-primary mb-0.5">
                    {dest.region}
                  </p>
                  <h2 className="font-serif text-2xl text-forest font-bold">
                    Eating in {dest.name}
                  </h2>
                </div>
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="text-sm text-amber-primary hover:underline underline-offset-2 font-semibold"
                >
                  View destination →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {spots.map((spot) => (
                  <FoodCard key={spot.id} spot={spot} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
