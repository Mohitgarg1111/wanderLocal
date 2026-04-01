"use client";

import { useState } from "react";
import { Loader } from "@/components/home/Loader";
import { CinematicHero } from "@/components/home/CinematicHero";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { DestinationReveal } from "@/components/home/DestinationReveal";
import { StayExperience } from "@/components/home/StayExperience";
import { FoodMarketSection } from "@/components/home/FoodMarketSection";
import { TravelPathSection } from "@/components/home/TravelPathSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [heroVisible, setHeroVisible] = useState(false);

  function handleLoaderComplete() {
    setLoading(false);
    setTimeout(() => setHeroVisible(true), 100);
  }

  return (
    <>
      {loading && <Loader onComplete={handleLoaderComplete} />}

      {!loading && (
        <main className="animate-in fade-in duration-700">
          <CinematicHero visible={heroVisible} />
          <ManifestoSection />
          <DestinationReveal />
          <StayExperience />
          <FoodMarketSection />
          <TravelPathSection />
          <PhilosophySection />
          <FinalCTA />
        </main>
      )}
    </>
  );
}