"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1800&q=85",
    location: "Chitkul",
    region: "Kinnaur · 3,450m",
    mood: "The last village before Tibet",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1800&q=85",
    location: "Shoja",
    region: "Seraj Valley · 2,700m",
    mood: "A meadow at the edge of clouds",
  },
  {
    src: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1800&q=85",
    location: "Tirthan Valley",
    region: "Kullu · 1,600m",
    mood: "Where trout rivers run cold",
  },
];

const chars = "Travel Beyond\nthe Tourist Map".split("");

export function CinematicHero({ visible }: { visible: boolean }) {
  const [idx, setIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 220]);
  const heroScale = useTransform(scrollY, [0, 700], [1, 1.12]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const textY = useTransform(scrollY, [0, 400], [0, -80]);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => {
      setPrevIdx(idx);
      setIdx((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(t);
  }, [idx, visible]);

  const slide = slides[idx];
  const prev = prevIdx !== null ? slides[prevIdx] : null;

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden bg-[#0e0b07]"
    >
      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
        }}
      />

      {/* Background images with parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: heroY, scale: heroScale }}
      >
        {/* Previous slide fading out */}
        <AnimatePresence>
          {prev && (
            <motion.div
              key={`prev-${prevIdx}`}
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            >
              <Image
                src={prev.src}
                alt={prev.location}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Current slide */}
        <motion.div
          key={`curr-${idx}`}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          <Image
            src={slide.src}
            alt={slide.location}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </motion.div>

      {/* Layered gradient atmosphere */}
      <div className="absolute inset-0 z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b07] via-[#0e0b07]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0b07]/50 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0e0b07] to-transparent" />
      </div>

      {/* Main content */}
      <motion.div
        className="absolute inset-0 z-30 flex flex-col justify-end pb-[10vh]"
        style={{ y: textY, opacity: heroOpacity }}
      >
        <div className="max-w-screen-xl mx-auto px-6 lg:px-14 w-full">
          {/* Top label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 20 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-8 h-px bg-amber-primary/70" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-white/50 uppercase">
              Local-First Travel Discovery
            </span>
          </motion.div>

          {/* Giant headline — split lines for stagger */}
          <div className="overflow-hidden mb-2">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: visible ? "0%" : "100%" }}
              transition={{ delay: 0.5, duration: 1, ease: [0.76, 0, 0.24, 1] }}
              className="font-serif text-[clamp(52px,9vw,130px)] font-bold text-white leading-[0.92] tracking-[-0.03em]"
            >
              Travel Beyond
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-10">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: visible ? "0%" : "100%" }}
              transition={{ delay: 0.65, duration: 1, ease: [0.76, 0, 0.24, 1] }}
              className="font-serif text-[clamp(52px,9vw,130px)] font-bold leading-[0.92] tracking-[-0.03em]"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.4)", color: "transparent" }}
            >
              the Tourist Map
            </motion.h1>
          </div>

          {/* Bottom row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 16 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-[15px] text-white/60 leading-relaxed max-w-sm"
            >
              Hidden villages. Local families. Dhabas with no English menus.
              Real Himachal, not the filtered version.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 20 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="flex items-center gap-4"
            >
              <Link
                href="/destinations"
                className="group flex items-center gap-3 px-7 py-4 rounded-full bg-amber-primary text-white text-[13px] font-bold tracking-wide hover:bg-amber-dark transition-all duration-300"
              >
                Discover Places
                <ArrowDownRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                />
              </Link>
              <Link
                href="/itineraries"
                className="text-[13px] font-semibold text-white/60 hover:text-white transition-colors underline underline-offset-4 decoration-white/20"
              >
                View Itineraries
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Location indicator — bottom right */}
      <motion.div
        className="absolute bottom-8 right-8 z-40 text-right"
        style={{ opacity: heroOpacity }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-white font-semibold text-sm tracking-wide">
              {slide.location}
            </p>
            <p className="text-white/40 text-[10px] tracking-widest uppercase mt-0.5">
              {slide.region}
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Slide counter */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setPrevIdx(idx); setIdx(i); }}
            aria-label={`Slide ${i + 1}`}
            className="h-[3px] rounded-full transition-all duration-500 bg-white/30"
            style={{ width: i === idx ? 28 : 10, background: i === idx ? "rgba(196,123,58,0.9)" : "rgba(255,255,255,0.25)" }}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-6 lg:left-14 z-40 flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ delay: 1.4 }}
        style={{ opacity: heroOpacity }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-white/0 via-white/40 to-white/0"
        />
        <span className="text-[9px] tracking-[0.25em] text-white/30 uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
