"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const lines = [
  "Most travel platforms are",
  "booking engines in disguise.",
  "We built something different.",
];

const pillars = [
  {
    num: "01",
    title: "No booking fees. Ever.",
    body: "Contact hosts directly. No commission taken. No platform standing between you and the person whose home you're sleeping in.",
  },
  {
    num: "02",
    title: "Local intel, not influencer trips.",
    body: "Every listing, food spot, and trail on here was found by someone who walked it — not pitched in a press release.",
  },
  {
    num: "03",
    title: "Places worth protecting.",
    body: "We share hidden spots with trust that you'll leave them better than you found them. No geotagging. No crowds you brought.",
  },
];

function AnimatedLine({ text, delay }: { text: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "100%" }}
        animate={inView ? { y: "0%" } : { y: "100%" }}
        transition={{ duration: 0.9, delay, ease: [0.76, 0, 0.24, 1] }}
      >
        {text}
      </motion.span>
    </div>
  );
}

export function ManifestoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0e0b07] overflow-hidden py-32 lg:py-48"
    >
      {/* Faint grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-14">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="w-8 h-px bg-amber-primary/60" />
          <span className="text-[10px] font-bold tracking-[0.3em] text-white/30 uppercase">
            Why we exist
          </span>
        </motion.div>

        {/* Giant manifesto lines */}
        <div className="mb-24">
          <h2 className="font-serif text-[clamp(36px,6vw,88px)] font-bold text-white leading-[1.0] tracking-[-0.02em]">
            {lines.map((line, i) => (
              <AnimatedLine key={line} text={line} delay={i * 0.12} />
            ))}
          </h2>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
              className="bg-[#0e0b07] p-8 lg:p-10 group hover:bg-white/[0.03] transition-colors duration-500"
            >
              <div className="text-[11px] font-bold text-amber-primary/60 tracking-[0.2em] mb-6">
                {p.num}
              </div>
              <h3 className="font-serif text-xl lg:text-2xl text-white font-bold mb-4 leading-tight">
                {p.title}
              </h3>
              <p className="text-[13px] text-white/40 leading-relaxed">
                {p.body}
              </p>
              <div className="mt-8 w-8 h-px bg-amber-primary/30 group-hover:w-16 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Pull quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="mt-24 border-l-2 border-amber-primary/30 pl-8 max-w-2xl"
        >
          <p className="font-serif italic text-2xl lg:text-3xl text-white/50 leading-relaxed">
            "The best travel isn't found on a booking platform. It's whispered
            by a local, written in a notebook, discovered by wandering."
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
