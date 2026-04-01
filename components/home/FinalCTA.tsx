"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    name: "Jibhi",
    tagline: "Pine forests",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    slug: "jibhi",
  },
  {
    name: "Chitkul",
    tagline: "Last village",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80",
    slug: "chitkul",
  },
  {
    name: "Shoja",
    tagline: "Meadow clouds",
    img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
    slug: "shoja",
  },
];

export function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 0.5], [1.08, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0e0b07] overflow-hidden py-32 lg:py-48"
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: bgScale }}
      >
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=75"
          alt="Mountain landscape"
          fill
          className="object-cover opacity-20"
          sizes="100vw"
        />
      </motion.div>

      {/* Vignette */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0e0b07] via-transparent to-[#0e0b07]" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0e0b07] via-transparent to-[#0e0b07]" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-14">
        {/* Three destination cards */}
        <div className="grid grid-cols-3 gap-3 mb-24 max-w-2xl mx-auto">
          {destinations.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.8 }}
            >
              <Link
                href={`/destinations/${d.slug}`}
                className="group relative block overflow-hidden rounded-xl aspect-[2/3]"
              >
                <Image
                  src={d.img}
                  alt={d.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <p className="font-serif text-sm font-bold text-white">{d.name}</p>
                  <p className="text-[9px] text-white/50">{d.tagline}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Big CTA text */}
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <span className="w-12 h-px bg-amber-primary/40" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-white/25 uppercase">
              Start exploring
            </span>
            <span className="w-12 h-px bg-amber-primary/40" />
          </motion.div>

          <div className="overflow-hidden mb-4">
            <motion.h2
              initial={{ y: "100%" }}
              animate={inView ? { y: "0%" } : {}}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
              className="font-serif text-[clamp(44px,8vw,110px)] font-bold text-white leading-[0.9] tracking-[-0.03em]"
            >
              The mountains
            </motion.h2>
          </div>
          <div className="overflow-hidden mb-12">
            <motion.h2
              initial={{ y: "100%" }}
              animate={inView ? { y: "0%" } : {}}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.45 }}
              className="font-serif text-[clamp(44px,8vw,110px)] font-bold leading-[0.9] tracking-[-0.03em]"
              style={{
                WebkitTextStroke: "1.5px rgba(255,255,255,0.25)",
                color: "transparent",
              }}
            >
              are waiting.
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/destinations"
              className="group flex items-center gap-3 px-8 py-4 rounded-full bg-amber-primary text-white text-[13px] font-bold tracking-wide hover:bg-amber-dark transition-all duration-300"
            >
              Explore All Destinations
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
            <Link
              href="/stays"
              className="px-8 py-4 rounded-full border border-white/15 text-white/60 text-[13px] font-semibold hover:text-white hover:border-white/30 transition-all duration-300"
            >
              Browse Local Stays
            </Link>
          </motion.div>

          {/* Disclaimer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1.1 }}
            className="mt-10 text-[11px] text-white/20 tracking-wide"
          >
            No booking fees · No platform commissions · Contact hosts directly
          </motion.p>
        </div>
      </div>
    </section>
  );
}
