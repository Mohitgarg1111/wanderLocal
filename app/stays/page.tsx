import type { Metadata } from "next";
import { stays, destinations } from "@/data";
import { StayCard } from "@/components/stay/StayCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Local Stays — Sleep where tourists don't look",
  description:
    "Independently run homestays, eco cottages, riverside camps, and Kinnauri heritage stays. Contact hosts directly.",
};

export default function StaysPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Page hero */}
      <div className="bg-forest py-14 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel light>Local Stays</SectionLabel>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-2 mb-4 tracking-tight">
            Sleep where it matters
          </h1>
          <p className="text-[15px] text-brand-300 leading-relaxed max-w-xl mb-6">
            Every stay is independently run by locals. Contact hosts directly.
            No platform fees. No inflated rates.
          </p>
          <div className="bg-amber-primary/15 border-l-[3px] border-amber-primary rounded-r-lg px-4 py-3 max-w-lg">
            <p className="text-[13px] text-brand-300">
              WanderLocal helps you discover trusted local stays. Bookings and
              payments happen directly with the host — not through this site.
            </p>
          </div>
        </div>
      </div>

      {/* Stays grouped by destination */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12">
        {destinations.map((dest) => {
          const destStays = stays.filter((s) => s.destinationId === dest.id);
          if (destStays.length === 0) return null;
          return (
            <section key={dest.id} className="mb-14">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-amber-primary mb-0.5">
                    {dest.region}
                  </p>
                  <h2 className="font-serif text-2xl text-forest font-bold">
                    {dest.name}
                  </h2>
                </div>
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="text-sm text-amber-primary hover:underline underline-offset-2 font-semibold"
                >
                  View destination →
                </Link>
              </div>
              <div className="flex flex-col gap-5">
                {destStays.map((stay) => (
                  <StayCard key={stay.id} stay={stay} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
