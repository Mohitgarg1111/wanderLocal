"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { DestinationCard } from "@/components/destination/DestinationCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { destinations } from "@/data";

export default function WishlistPage() {
  const { wishlist, isSaved, toggle, hydrated } = useWishlist();
  const saved = destinations.filter((d) => wishlist.includes(d.id));

  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Header */}
      <div className="bg-forest py-14 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel light>Your List</SectionLabel>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-2 mb-2">
            Saved Destinations
          </h1>
          <p className="text-brand-300 text-[15px]">
            {hydrated
              ? `${saved.length} place${saved.length !== 1 ? "s" : ""} saved`
              : "Loading…"}
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12">
        {/* Loading state */}
        {!hydrated ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-8 h-8 rounded-full border-2 border-amber-primary border-t-transparent animate-spin" />
          </div>
        ) : saved.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 gap-5 text-stone-soft">
            <Heart size={48} strokeWidth={1.2} className="text-brand-300" />
            <p className="text-xl font-semibold text-forest">
              Nothing saved yet
            </p>
            <p className="text-sm">
              Browse destinations and tap the heart to save them here.
            </p>
            <Link
              href="/destinations"
              className="mt-2 px-6 py-3 rounded-lg bg-amber-primary text-white text-sm font-bold hover:bg-amber-dark transition-colors"
            >
              Explore Destinations →
            </Link>
          </div>
        ) : (
          /* Saved grid */
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {saved.map((d) => (
                <DestinationCard
                  key={d.id}
                  destination={d}
                  isSaved={isSaved(d.id)}
                  onToggleSave={toggle}
                />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/destinations"
                className="text-sm text-amber-primary underline underline-offset-2 font-semibold"
              >
                Discover more destinations →
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
