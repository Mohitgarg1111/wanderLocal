"use client";

import { useWishlist } from "@/hooks/useWishlist";
import { DestinationHero } from "@/components/destination/DestinationHero";
import type { Destination } from "@/types";

interface Props {
  destination: Destination;
}

export function DestinationHeroWrapper({ destination }: Props) {
  const { isSaved, toggle } = useWishlist();
  return (
    <DestinationHero
      destination={destination}
      isSaved={isSaved(destination.id)}
      onToggleSave={() => toggle(destination.id)}
    />
  );
}
