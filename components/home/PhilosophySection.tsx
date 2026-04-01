"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";

const stats = [
  { value: "5", label: "Curated destinations", suffix: "" },
  { value: "20", label: "Local stays listed", suffix: "+" },
  { value: "0", label: "Platform booking fees", suffix: "" },
  { value: "100", label: "Direct host contact", suffix: "%" },
];

const principles = [
  "Every destination visited in person before listing",
  "No paid placements or sponsored content",
  "Hosts keep 100% of what guests pay",
  "Hidden spots shared responsibly",
  "Crowd levels tracked honestly — even if high",
];

export function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0e0b07] relative overflow-hidden py-28 lg:py-40"
    >
      {/* Subtle amber glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-amber-primary/[0.04] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: image with overlay */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="relative overflow-hidden rounded-2xl"
            style={{ height: "clamp(340px, 48vw, 600px)" }}
          >
            <motion.div className="absolute inset-0" style={{ y: imgY }}>
              <Image
                src="https://images.unsplash.com/photo-1544198365-f5d60b6d8190?w=1000&q=80"
                alt="Local host in mountains"
                fill
                className="object-cover scale-110"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b07]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0e0b07]/20" />

            {/* Floating principles list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute bottom-6 left-6 right-6 bg-black/50 backdrop-blur-md rounded-xl p-5 border border-white/10"
            >
              <p className="text-[10px] font-bold tracking-[0.25em] text-amber-primary/80 uppercase mb-3">
                Our curation principles
              </p>
              <ul className="flex flex-col gap-2">
                {principles.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 + i * 0.08 }}
                    className="flex items-center gap-2.5 text-[12px] text-white/70"
                  >
                    <span className="w-1 h-1 rounded-full bg-amber-primary flex-shrink-0" />
                    {p}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Right: stats + copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="w-8 h-px bg-amber-primary/60" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-white/30 uppercase">
                Our philosophy
              </span>
            </motion.div>

            <div className="overflow-hidden mb-8">
              <motion.h2
                initial={{ y: "100%" }}
                animate={inView ? { y: "0%" } : {}}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                className="font-serif text-[clamp(36px,5vw,64px)] font-bold text-white leading-[0.95] tracking-[-0.02em]"
              >
                Curated by
                <br />
                people who
                <br />
                <span className="text-amber-primary">went there.</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-[15px] text-white/40 leading-relaxed mb-12 max-w-md"
            >
              WanderLocal isn't an algorithm. Every destination, every stay, every
              food spot was put here by someone who walked those trails, slept in
              those rooms, and ate that food. No press trips. No paid placements.
            </motion.p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.7 }}
                  className="p-5 border border-white/5 rounded-xl hover:border-white/10 transition-colors"
                >
                  <div className="font-serif text-[clamp(28px,4vw,48px)] font-bold text-white leading-none mb-2">
                    {s.value}
                    <span className="text-amber-primary">{s.suffix}</span>
                  </div>
                  <div className="text-[11px] text-white/30 leading-tight">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
