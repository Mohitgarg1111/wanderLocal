import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { destinations, stays, foodSpots, itineraries } from "@/data";
import { getStaysByDestination, getFoodByDestination } from "@/lib/utils";
import { DestinationHeroWrapper } from "@/components/destination/DestinationHeroWrapper";
import { DestinationStats } from "@/components/destination/DestinationStats";
import { DestinationScores } from "@/components/destination/DestinationScores";
import { DestinationTabs } from "@/components/destination/DestinationTabs";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dest = destinations.find((d) => d.slug === params.slug);
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: `${dest.name} — ${dest.tagline}`,
    description: dest.overview.slice(0, 155) + "…",
  };
}

export default function DestinationDetailPage({ params }: Props) {
  const dest = destinations.find((d) => d.slug === params.slug);
  if (!dest) notFound();

  const destStays = getStaysByDestination(stays, dest.id);
  const destFood = getFoodByDestination(foodSpots, dest.id);
  const destItinerary = itineraries.find((i) => i.destinationId === dest.id);

  return (
    <div className="bg-brand-50 min-h-screen pt-[68px]">
      {/* Hero — client component for gallery + wishlist */}
      <DestinationHeroWrapper destination={dest} />

      {/* Quick stats + scores */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 mt-8 flex flex-col gap-4">
        <DestinationStats destination={dest} />
        <DestinationScores destination={dest} />
      </div>

      {/* Tabbed content */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 mt-8">
        <DestinationTabs
          destination={dest}
          stays={destStays}
          food={destFood}
          itinerary={destItinerary}
        />
      </div>
    </div>
  );
}
