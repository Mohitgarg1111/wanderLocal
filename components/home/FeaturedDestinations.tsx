"use client";

import Link from "next/link";
import { DestinationCard } from "@/components/destination/DestinationCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useWishlist } from "@/hooks/useWishlist";
import { destinations } from "@/data";

export function FeaturedDestinations() {
  const { isSaved, toggle } = useWishlist();
  const featured = destinations.slice(0, 4);

  return (
    <section className="bg-white py-20 px-6 lg:px-12">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <SectionLabel>Hidden Himalayas</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-4xl text-forest font-bold">
              Offbeat destinations worth the detour
            </h2>
          </div>
          <Link
            href="/destinations"
            className="text-sm font-semibold text-amber-primary border border-amber-primary/40 rounded-lg px-4 py-2.5 hover:bg-amber-primary/5 transition-colors whitespace-nowrap"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((d) => (
            <DestinationCard
              key={d.id}
              destination={d}
              isSaved={isSaved(d.id)}
              onToggleSave={toggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
