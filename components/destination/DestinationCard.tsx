"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";
import type { Destination } from "@/types";

interface DestinationCardProps {
  destination: Destination;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export function DestinationCard({
  destination: d,
  isSaved,
  onToggleSave,
}: DestinationCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-2xl overflow-hidden border border-brand-200 bg-white",
        "transition-all duration-300 ease-out",
        hovered ? "shadow-2xl -translate-y-1.5" : "shadow-sm"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link
        href={`/destinations/${d.slug}`}
        className="relative block overflow-hidden"
        style={{ paddingBottom: "62%" }}
      >
        <Image
          src={d.card}
          alt={d.name}
          fill
          className={cn(
            "object-cover transition-transform duration-700",
            hovered ? "scale-110" : "scale-100"
          )}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        {/* Tags */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {d.tags.slice(0, 2).map((t) => (
            <Tag key={t} label={t} variant="subtle" />
          ))}
        </div>

        {/* Location text */}
        <div className="absolute bottom-4 left-4 right-12">
          <h2 className="font-serif text-xl font-bold text-white leading-tight">
            {d.name}
          </h2>
          <p className="text-xs text-white/75 mt-0.5">{d.region}</p>
        </div>
      </Link>

      {/* Wishlist button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          onToggleSave(d.id);
        }}
        aria-label={isSaved ? "Remove from wishlist" : "Save destination"}
        className={cn(
          "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center",
          "bg-white/90 backdrop-blur-sm border border-white/50",
          "transition-transform duration-200 hover:scale-110"
        )}
      >
        <Heart
          size={15}
          className={cn(
            "transition-colors",
            isSaved ? "fill-rose-500 text-rose-500" : "text-stone-soft"
          )}
        />
      </button>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-[13px] text-stone-muted leading-relaxed mb-3 flex-1">
          {d.tagline}
        </p>

        <div className="flex items-center gap-4 text-[12px] text-stone-soft mb-3">
          <span>🏔 {d.altitude}</span>
          <span>👥 Crowd {d.crowdLevel}/10</span>
          <span>📡 Remote {d.remoteScore}/10</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-brand-100">
          <span className="text-[12px] text-stone-hint font-semibold">
            From {d.budgetEstimate.split("–")[0].trim()}
          </span>
          <Link
            href={`/destinations/${d.slug}`}
            className="text-[12px] font-bold text-amber-primary hover:underline underline-offset-2"
          >
            Explore →
          </Link>
        </div>
      </div>
    </article>
  );
}
