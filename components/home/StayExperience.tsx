"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { stays } from "@/data";
import { ArrowUpRight } from "lucide-react";

const featured = stays.slice(0, 4);

const stayTypes = [
  { emoji: "🏡", label: "Village Homestay" },
  { emoji: "⛺", label: "Riverside Camp" },
  { emoji: "🌲", label: "Eco Cottage" },
  { emoji: "🏔", label: "Kinnauri Stay" },
];

export function StayExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeStay, setActiveStay] = useState(0);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f5f0e8] relative overflow-hidden py-28 lg:py-40"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(196,123,58,0.06) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(44,35,24,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-px bg-amber-primary/60" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-amber-dark/50 uppercase">
                Local Stays
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                className="font-serif text-[clamp(36px,6vw,80px)] font-bold text-forest leading-[0.92] tracking-[-0.02em]"
              >
                Sleep where
                <br />
                it matters.
              </motion.h2>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-[14px] text-stone-muted leading-relaxed max-w-xs lg:text-right"
          >
            No platform fees. No inflated rates. Contact hosts directly and sleep
            somewhere real.
          </motion.p>
        </div>

        {/* Main layout — big featured + list */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 mb-16">
          {/* Featured stay image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="relative overflow-hidden rounded-2xl"
            style={{ minHeight: "clamp(300px, 45vw, 580px)" }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStay}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={featured[activeStay]?.images[0] ?? ""}
                  alt={featured[activeStay]?.name ?? ""}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Stay info overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase mb-1">
                    {featured[activeStay]?.type}
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-white mb-1">
                    {featured[activeStay]?.name}
                  </h3>
                  <p className="text-sm font-bold text-amber-primary">
                    {featured[activeStay]?.priceRange}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Stay selector list */}
          <div className="flex flex-col gap-2">
            {featured.map((stay, i) => (
              <motion.button
                key={stay.id}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                onClick={() => setActiveStay(i)}
                className={`group text-left p-5 rounded-xl border transition-all duration-300 ${
                  activeStay === i
                    ? "border-amber-primary/40 bg-white shadow-sm"
                    : "border-brand-200 bg-white/50 hover:bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div
                      className={`text-[10px] font-bold tracking-widest uppercase mb-1 transition-colors ${
                        activeStay === i ? "text-amber-primary" : "text-stone-soft"
                      }`}
                    >
                      {stay.type}
                    </div>
                    <div className="font-semibold text-[15px] text-forest leading-tight">
                      {stay.name}
                    </div>
                    <div className="text-[12px] text-stone-soft mt-0.5">
                      by {stay.host}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs font-bold text-amber-primary">
                      ⭐ {stay.rating}
                    </div>
                    <div className="text-[10px] text-stone-soft mt-0.5">
                      {stay.reviews} reviews
                    </div>
                  </div>
                </div>
                {activeStay === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-3 pt-3 border-t border-brand-100"
                  >
                    <p className="text-[12px] text-stone-muted leading-relaxed line-clamp-2">
                      {stay.shortDescription}
                    </p>
                  </motion.div>
                )}
              </motion.button>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-2"
            >
              <Link
                href="/stays"
                className="group flex items-center gap-2 text-[13px] font-semibold text-stone-muted hover:text-forest transition-colors px-2"
              >
                All local stays
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Stay type chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-wrap gap-3"
        >
          {stayTypes.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-200 bg-white text-[12px] font-semibold text-stone-muted"
            >
              <span>{s.emoji}</span>
              {s.label}
            </div>
          ))}

          <div className="flex-1 min-w-[200px] flex items-center">
            <div className="w-full h-px bg-gradient-to-r from-brand-200 to-transparent" />
          </div>

          <div className="flex items-center gap-2 px-4 py-2 bg-amber-primary/10 border border-amber-primary/20 rounded-full text-[12px] font-bold text-amber-dark">
            No booking fees · Contact hosts directly
          </div>
        </motion.div>
      </div>
    </section>
  );
}
