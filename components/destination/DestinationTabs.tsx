"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { StayCard } from "@/components/stay/StayCard";
import { FoodCard } from "@/components/food/FoodCard";
import { ItineraryCard } from "@/components/itinerary/ItineraryCard";
import { ContactButton } from "@/components/ui/ContactButton";
import type { Destination, Stay, FoodSpot, Itinerary } from "@/types";

interface Props {
  destination: Destination;
  stays: Stay[];
  food: FoodSpot[];
  itinerary: Itinerary | undefined;
}

const TABS = ["Overview", "Stays", "Food", "Hidden Spots", "Itinerary"] as const;
type Tab = (typeof TABS)[number];

export function DestinationTabs({ destination: d, stays, food, itinerary }: Props) {
  const [tab, setTab] = useState<Tab>("Overview");

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-0 border-b border-brand-200 overflow-x-auto scrollbar-hide -mx-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "px-4 py-3 text-[13px] font-semibold whitespace-nowrap border-b-2 transition-colors -mb-px",
              tab === t
                ? "border-amber-primary text-amber-primary"
                : "border-transparent text-stone-soft hover:text-forest"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="pt-8 pb-16">

        {/* ── OVERVIEW ─────────────────────────────────── */}
        {tab === "Overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
            <div className="flex flex-col gap-8">
              <section>
                <h2 className="font-serif text-2xl text-forest font-bold mb-4">
                  Overview
                </h2>
                <p className="text-[15px] text-forest/80 leading-[1.85]">
                  {d.overview}
                </p>
              </section>
              <section>
                <h3 className="font-serif text-xl text-forest font-bold mb-3">
                  Why go here
                </h3>
                <p className="text-[15px] text-forest/80 leading-[1.85]">
                  {d.whyGoHere}
                </p>
              </section>
              <section>
                <h3 className="font-serif text-xl text-forest font-bold mb-3">
                  How to reach
                </h3>
                <p className="text-[15px] text-forest/80 leading-[1.85]">
                  {d.howToReach}
                </p>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-5">
              <div className="bg-white rounded-2xl p-5 border border-brand-200">
                <h4 className="text-sm font-bold text-forest mb-4">
                  Wifi & Safety
                </h4>
                <p className="text-[13px] text-stone-muted leading-relaxed mb-3">
                  <strong className="text-amber-dark">📡 Wifi:</strong>{" "}
                  {d.wifiAvailability}
                </p>
                <p className="text-[13px] text-stone-muted leading-relaxed">
                  <strong className="text-emerald-700">🛡 Safety:</strong>{" "}
                  {d.safetyNotes}
                </p>
              </div>
              <div className="bg-brand-100 rounded-2xl p-5 border border-brand-200">
                <h4 className="text-sm font-bold text-forest mb-3">
                  Best For
                </h4>
                <div className="flex flex-wrap gap-2 mb-4">
                  {d.bestFor.map((b) => (
                    <span
                      key={b}
                      className="text-[12px] bg-white border border-brand-200 text-stone-muted px-2.5 py-1 rounded-full font-medium"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <p className="text-[13px] text-stone-muted">
                  <strong className="text-forest">Best time:</strong>{" "}
                  {d.bestTime}
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* ── STAYS ────────────────────────────────────── */}
        {tab === "Stays" && (
          <div className="flex flex-col gap-6">
            <div className="bg-amber-primary/10 border-l-[3px] border-amber-primary rounded-r-lg px-4 py-3">
              <p className="text-[13px] text-stone-muted">
                <strong className="text-amber-dark">Booking notice:</strong>{" "}
                WanderLocal lists stays for discovery only. Contact hosts
                directly — no platform fees.
              </p>
            </div>
            {stays.length === 0 ? (
              <p className="text-stone-soft text-center py-16">
                Stay listings coming soon for {d.name}.
              </p>
            ) : (
              stays.map((s) => <StayCard key={s.id} stay={s} />)
            )}
          </div>
        )}

        {/* ── FOOD ─────────────────────────────────────── */}
        {tab === "Food" && (
          <div>
            {food.length === 0 ? (
              <p className="text-stone-soft text-center py-16">
                Food listings coming soon for {d.name}.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {food.map((f) => (
                  <FoodCard key={f.id} spot={f} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── HIDDEN SPOTS ─────────────────────────────── */}
        {tab === "Hidden Spots" && (
          <div className="flex flex-col gap-6">
            <div className="bg-brand-100 rounded-xl p-4 text-[13px] text-stone-muted leading-relaxed">
              These spots aren't on major platforms. We share them because we
              trust you to be a responsible visitor — leave no trace, respect
              the locals, and don't geotag.
            </div>

            {d.hiddenSpots.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 border border-brand-200 flex gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-lg flex-shrink-0">
                  🗺
                </div>
                <div>
                  <h3 className="font-semibold text-[16px] text-forest mb-1.5">
                    {s.name}
                  </h3>
                  <p className="text-[14px] text-stone-muted leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Local market */}
            <div className="bg-white rounded-2xl p-6 border border-brand-200 mt-2">
              <h3 className="font-serif text-xl text-forest font-bold mb-2">
                🛍 {d.localMarket.name}
              </h3>
              <p className="text-[14px] text-stone-muted leading-relaxed mb-4">
                {d.localMarket.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                <div>
                  <p className="font-bold text-amber-dark mb-2">What to buy</p>
                  <ul className="flex flex-col gap-1.5">
                    {d.localMarket.whatToBuy.map((item) => (
                      <li key={item} className="flex gap-2 text-stone-muted">
                        <span>·</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-amber-dark mb-2">Timings</p>
                  <p className="text-stone-muted mb-3">
                    {d.localMarket.timings}
                  </p>
                  <p className="font-bold text-amber-dark mb-1">
                    Bargaining tip
                  </p>
                  <p className="text-stone-muted italic">
                    {d.localMarket.bargainingTip}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── ITINERARY ─────────────────────────────────── */}
        {tab === "Itinerary" && (
          <div>
            {!itinerary ? (
              <p className="text-stone-soft text-center py-16">
                Sample itinerary coming soon for {d.name}.
              </p>
            ) : (
              <ItineraryCard itinerary={itinerary} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
