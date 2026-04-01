"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";
import type { Destination } from "@/types";

interface DestinationHeroProps {
  destination: Destination;
  isSaved: boolean;
  onToggleSave: () => void;
}

export function DestinationHero({
  destination: d,
  isSaved,
  onToggleSave,
}: DestinationHeroProps) {
  const images = [d.hero, ...d.gallery];
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return (
    <div className="relative h-[70vh] min-h-[480px] overflow-hidden">
      {images.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === idx ? 1 : 0 }}
        >
          <Image
            src={src}
            alt={d.name}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70" />

      {/* Back button */}
      <div className="absolute top-20 left-6 lg:left-12">
        <Link
          href="/destinations"
          className="flex items-center gap-1.5 text-white/90 text-sm bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-2 rounded-lg hover:bg-white/20 transition-colors"
        >
          <ChevronLeft size={15} /> All Destinations
        </Link>
      </div>

      {/* Save button */}
      <button
        onClick={onToggleSave}
        className="absolute top-20 right-6 lg:right-12 flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white/20 transition-colors"
      >
        <Heart size={15} className={isSaved ? "fill-white" : ""} />
        {isSaved ? "Saved" : "Save"}
      </button>

      {/* Gallery nav arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/50 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/50 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-6 right-8 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className="h-2 rounded-full transition-all"
                style={{
                  width: i === idx ? 20 : 8,
                  background:
                    i === idx ? "#fff" : "rgba(255,255,255,0.4)",
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Text content */}
      <div className="absolute bottom-8 left-6 lg:left-12 right-6 lg:right-12">
        <div className="flex flex-wrap gap-2 mb-3">
          {d.tags.map((t) => (
            <Tag key={t} label={t} variant="subtle" />
          ))}
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-1">
          {d.name}
        </h1>
        <p className="text-white/75 text-base">
          {d.region} · {d.altitude}
        </p>
      </div>
    </div>
  );
}
