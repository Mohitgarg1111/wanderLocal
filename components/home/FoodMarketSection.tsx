"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { foodSpots } from "@/data";
import { ArrowUpRight } from "lucide-react";

const featured = foodSpots.slice(0, 6);

const bgImages = [
  "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80",
  "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&q=80",
  "https://images.unsplash.com/photo-1567337710282-00832b415979?w=1200&q=80",
];

export function FoodMarketSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0e0b07] relative overflow-hidden py-28 lg:py-40"
    >
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-14">
        {/* Header */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-px bg-amber-primary/60" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-white/30 uppercase">
                Local Food
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                className="font-serif text-[clamp(36px,6vw,80px)] font-bold text-white leading-[0.92] tracking-[-0.02em]"
              >
                Eat where
                <br />
                <span
                  style={{
                    WebkitTextStroke: "1px rgba(255,255,255,0.3)",
                    color: "transparent",
                  }}
                >
                  locals eat.
                </span>
              </motion.h2>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-[14px] text-white/40 leading-relaxed max-w-xs"
          >
            No tourist menus. No paid rankings. Just the dhabas and home
            kitchens that earn their reputation every day.
          </motion.p>
        </div>

        {/* Asymmetric image + food list layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-start">
          {/* Left: parallax image stack */}
          <motion.div className="relative h-[400px] lg:h-[560px]">
            <motion.div
              className="absolute top-0 left-0 w-[75%] h-[70%] rounded-xl overflow-hidden"
              style={{ y: imgY }}
            >
              <Image
                src="https://images.unsplash.com/photo-1567337710282-00832b415979?w=800&q=80"
                alt="Local dhaba"
                fill
                className="object-cover"
                sizes="40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="text-[10px] font-bold tracking-widest text-white/60 uppercase">
                  Chulha Dhaba · Jibhi
                </span>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-xl overflow-hidden border-4 border-[#0e0b07]"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.9 }}
            >
              <Image
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80"
                alt="Mountain food"
                fill
                className="object-cover"
                sizes="30vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="text-[10px] font-bold tracking-widest text-white/60 uppercase">
                  Himalayan Hearth · Chitkul
                </span>
              </div>
            </motion.div>

            {/* Floating stat */}
            <motion.div
              className="absolute top-[40%] right-[15%] bg-amber-primary/10 backdrop-blur-sm border border-amber-primary/20 rounded-xl p-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <div className="text-2xl font-bold text-white">10+</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wide">
                Curated spots
              </div>
            </motion.div>
          </motion.div>

          {/* Right: food spot cards */}
          <div className="flex flex-col gap-3">
            {featured.map((spot, i) => (
              <motion.div
                key={spot.id}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
                className="group flex items-start gap-4 p-4 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 cursor-default"
              >
                {/* Rating badge */}
                <div className="w-10 h-10 rounded-lg bg-amber-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-[11px] font-bold text-amber-primary">
                    {spot.rating}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-[14px] text-white/80 truncate">
                      {spot.name}
                    </h4>
                    <span className="text-[10px] text-white/30 flex-shrink-0">
                      · {spot.type}
                    </span>
                  </div>
                  <p className="text-[12px] text-white/40 mb-2 line-clamp-1">
                    {spot.speciality}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {spot.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-bold tracking-wide uppercase px-2 py-0.5 bg-white/5 text-white/30 rounded-full border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="text-[10px] text-white/25 ml-1">
                      {spot.priceRange.split("–")[0].trim()}+
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              className="pt-2 pl-2"
            >
              <Link
                href="/food"
                className="group flex items-center gap-2 text-[13px] font-semibold text-white/30 hover:text-white transition-colors"
              >
                All food spots
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Markets strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="border-t border-white/5 pt-12 flex flex-wrap items-center gap-6"
        >
          <span className="text-[11px] font-bold tracking-[0.25em] text-white/20 uppercase">
            Local markets
          </span>
          {["Shoja Weekly Bazaar", "Banjar Bazaar", "Sangla Bazaar", "Barshaini Market"].map(
            (m) => (
              <span
                key={m}
                className="text-[12px] text-white/30 border border-white/8 px-4 py-1.5 rounded-full hover:text-white/60 hover:border-white/20 transition-colors cursor-default"
              >
                {m}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
