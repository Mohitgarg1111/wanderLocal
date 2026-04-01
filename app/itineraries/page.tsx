import type { Metadata } from "next";
import { itineraries } from "@/data";
import { ItineraryCard } from "@/components/itinerary/ItineraryCard";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "Sample Itineraries — How to actually spend your time",
  description:
    "Not optimised. Not rushed. Day plans for Jibhi, Tirthan Valley, Chitkul, Kalga and Shoja that leave room to wander.",
};

export default function ItinerariesPage() {
  return (
    <div className="pt-[68px] min-h-screen bg-brand-50">
      {/* Page hero */}
      <div className="bg-forest py-14 px-6 lg:px-12">
        <div className="max-w-screen-xl mx-auto">
          <SectionLabel light>Sample Itineraries</SectionLabel>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-2 mb-4 tracking-tight">
            How to actually spend your time
          </h1>
          <p className="text-[15px] text-brand-300 leading-relaxed max-w-xl">
            Not optimised. Not rushed. Day plans that leave room to wander, eat
            slowly, and stay an extra night.
          </p>
        </div>
      </div>

      {/* Itinerary cards */}
      <div className="max-w-screen-lg mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 gap-8">
        {itineraries.map((itin) => (
          <ItineraryCard key={itin.id} itinerary={itin} />
        ))}
      </div>
    </div>
  );
}
