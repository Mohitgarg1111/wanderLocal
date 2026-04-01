"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80",
    label: "Chitkul, Kinnaur",
    alt: "Chitkul village with Himalayan peaks",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=80",
    label: "Shoja, Seraj Valley",
    alt: "Shoja meadow above the clouds",
  },
  {
    src: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1600&q=80",
    label: "Tirthan Valley",
    alt: "Tirthan river forest",
  },
];

export function HeroSection() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[1800ms]"
          style={{ opacity: i === idx ? 1 : 0 }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/65" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-end pb-[12vh]">
        <div className="w-full max-w-screen-xl mx-auto px-6 lg:px-12">
          <p className="text-[11px] font-bold tracking-[0.2em] text-white/70 uppercase mb-4">
            ✦ Hidden Himalayas · Local-First Travel
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6 max-w-3xl">
            Travel like
            <br />
            you belong there.
          </h1>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mb-8">
            Discover hidden Himalayan villages, stay with local families, eat at
            dhabas with no English menus. No booking fees. No tourist traps.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/destinations"
              className="px-6 py-3.5 rounded-lg bg-amber-primary text-white text-sm font-bold hover:bg-amber-dark transition-colors"
            >
              Explore Destinations →
            </Link>
            <Link
              href="/itineraries"
              className="px-6 py-3.5 rounded-lg border border-white/40 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              View Itineraries
            </Link>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 right-8 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className="h-2 rounded-full transition-all duration-400"
            style={{
              width: i === idx ? 24 : 8,
              background: i === idx ? "#fff" : "rgba(255,255,255,0.4)",
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Location label */}
      <p className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-[11px] text-white/55 tracking-widest">
        {slides[idx].label}
      </p>
    </section>
  );
}
