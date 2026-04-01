"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { destinations } from "@/data";

const featured = destinations.slice(0, 5);

function DestinationItem({
  dest,
  index,
}: {
  dest: (typeof destinations)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
      className={`group relative flex flex-col ${
        isEven ? "lg:flex-row" : "lg:flex-row-reverse"
      } gap-0 border-b border-white/5`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link
        href={`/destinations/${dest.slug}`}
        className="relative overflow-hidden lg:w-[52%] flex-shrink-0"
        style={{ minHeight: "clamp(240px, 40vw, 560px)" }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <Image
            src={dest.hero}
            alt={dest.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 52vw"
          />
        </motion.div>

        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Floating index */}
        <div className="absolute top-6 left-6 font-mono text-[10px] text-white/30 tracking-widest">
          {String(index + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
        </div>

        {/* Floating tags */}
        <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
          {dest.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 bg-black/40 backdrop-blur-sm text-white/80 border border-white/10 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between p-8 lg:p-14 bg-[#0e0b07]">
        <div>
          {/* Region label */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-5 h-px bg-amber-primary/50" />
            <span className="text-[10px] font-bold tracking-[0.25em] text-white/30 uppercase">
              {dest.region}
            </span>
          </div>

          {/* Name */}
          <Link href={`/destinations/${dest.slug}`}>
            <h3 className="font-serif text-[clamp(36px,5vw,72px)] font-bold text-white leading-[0.9] tracking-tight mb-5 hover:text-amber-primary/90 transition-colors duration-300">
              {dest.name}
            </h3>
          </Link>

          {/* Tagline */}
          <p className="text-[15px] text-white/40 leading-relaxed max-w-sm mb-8">
            {dest.tagline}
          </p>

          {/* Scores row */}
          <div className="flex flex-wrap gap-6 mb-12">
            {[
              { label: "Altitude", value: dest.altitude },
              { label: "Crowd", value: `${dest.crowdLevel}/10` },
              { label: "Remote", value: `${dest.remoteScore}/10` },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-[10px] font-bold tracking-[0.2em] text-white/25 uppercase mb-1">
                  {s.label}
                </div>
                <div className="text-sm font-semibold text-white/70">{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Link
          href={`/destinations/${dest.slug}`}
          className="group/btn self-start flex items-center gap-3 text-sm font-bold text-white/50 hover:text-white transition-colors duration-300"
        >
          <span>Explore {dest.name}</span>
          <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:bg-amber-primary group-hover/btn:border-amber-primary transition-all duration-300">
            <ArrowUpRight size={14} />
          </span>
        </Link>
      </div>
    </motion.div>
  );
}

export function DestinationReveal() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true });

  return (
    <section className="bg-[#0e0b07] border-t border-white/5">
      {/* Section header */}
      <div
        ref={headRef}
        className="max-w-screen-xl mx-auto px-6 lg:px-14 py-20 lg:py-28 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={headInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-amber-primary/60" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-white/30 uppercase">
              Hidden Himalayas
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={headInView ? { y: "0%" } : {}}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              className="font-serif text-[clamp(40px,7vw,96px)] font-bold text-white leading-[0.92] tracking-[-0.02em]"
            >
              Five places
              <br />
              <span
                style={{
                  WebkitTextStroke: "1px rgba(255,255,255,0.3)",
                  color: "transparent",
                }}
              >
                worth the detour.
              </span>
            </motion.h2>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={headInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <Link
            href="/destinations"
            className="group flex items-center gap-3 text-sm font-semibold text-white/40 hover:text-white transition-colors"
          >
            All destinations
            <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-amber-primary group-hover:border-amber-primary transition-all duration-300">
              <ArrowUpRight size={13} />
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Destination list */}
      <div>
        {featured.map((dest, i) => (
          <DestinationItem key={dest.id} dest={dest} index={i} />
        ))}
      </div>
    </section>
  );
}
