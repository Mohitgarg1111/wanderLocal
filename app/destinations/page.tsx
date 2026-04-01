"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { DestinationCard } from "@/components/destination/DestinationCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useWishlist } from "@/hooks/useWishlist";
import { filterDestinations } from "@/lib/utils";
import { destinations } from "@/data";
import type { DestinationFilters } from "@/types";

const defaultFilters: DestinationFilters = {
  search: "",
  budget: "all",
  vibe: "all",
  crowd: "all",
  bestFor: "all",
};

export default function DestinationsPage() {
  const [filters, setFilters] = useState<DestinationFilters>(defaultFilters);
  const { isSaved, toggle } = useWishlist();

  const filtered = useMemo(
    () => filterDestinations(destinations, filters),
    [filters]
  );

  const set =
    (key: keyof DestinationFilters) =>
    (
      e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
    ) =>
      setFilters((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Page hero */}
      <div className="bg-forest py-14 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel light>Hidden Himalayas</SectionLabel>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-2 mb-4 tracking-tight">
            Offbeat Destinations
          </h1>
          <p className="text-[15px] text-brand-300 leading-relaxed max-w-xl">
            Every destination here is hand-picked. No tourist traps. No
            sponsored placements. Just places worth the journey.
          </p>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-[68px] z-40 bg-white border-b border-brand-200 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-3 flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-soft"
            />
            <input
              type="text"
              placeholder="Search destinations..."
              value={filters.search}
              onChange={set("search")}
              className="pl-8 pr-4 py-2 text-[13px] border border-brand-200 rounded-lg bg-brand-50 focus:outline-none focus:border-amber-primary w-48"
            />
          </div>

          {/* Filter selects */}
          <select
            value={filters.budget}
            onChange={set("budget")}
            className="py-2 px-3 text-[13px] border border-brand-200 rounded-lg bg-brand-50 text-forest/80 focus:outline-none focus:border-amber-primary cursor-pointer"
          >
            <option value="all">All Budgets</option>
            <option value="budget">Budget</option>
            <option value="mid">Mid-Range</option>
            <option value="premium">Premium</option>
          </select>

          <select
            value={filters.vibe}
            onChange={set("vibe")}
            className="py-2 px-3 text-[13px] border border-brand-200 rounded-lg bg-brand-50 text-forest/80 focus:outline-none focus:border-amber-primary cursor-pointer"
          >
            <option value="all">All Vibes</option>
            <option value="peaceful">Peaceful</option>
            <option value="adventure">Adventure</option>
            <option value="social">Social</option>
          </select>

          <select
            value={filters.crowd}
            onChange={set("crowd")}
            className="py-2 px-3 text-[13px] border border-brand-200 rounded-lg bg-brand-50 text-forest/80 focus:outline-none focus:border-amber-primary cursor-pointer"
          >
            <option value="all">Any Crowd</option>
            <option value="low">Low Crowd</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <select
            value={filters.bestFor}
            onChange={set("bestFor")}
            className="py-2 px-3 text-[13px] border border-brand-200 rounded-lg bg-brand-50 text-forest/80 focus:outline-none focus:border-amber-primary cursor-pointer"
          >
            <option value="all">Best For</option>
            <option value="Solo">Solo</option>
            <option value="Couple">Couple</option>
            <option value="Family">Family</option>
            <option value="Backpacker">Backpacker</option>
          </select>

          <span className="ml-auto text-[12px] text-stone-soft">
            {filtered.length} destination{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Destination grid */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-10">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-stone-soft">
            <span className="text-5xl">🔍</span>
            <p className="text-lg font-semibold">
              No destinations match your filters
            </p>
            <button
              onClick={() => setFilters(defaultFilters)}
              className="text-sm text-amber-primary underline underline-offset-2"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((d) => (
              <DestinationCard
                key={d.id}
                destination={d}
                isSaved={isSaved(d.id)}
                onToggleSave={toggle}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
