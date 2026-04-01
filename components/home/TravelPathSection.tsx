"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { itineraries } from "@/data";

const featured = itineraries[0]; // Jibhi 3-day

const pathPoints = [
  { x: 10, y: 80, label: "Delhi", sub: "Departure" },
  { x: 25, y: 55, label: "Aut", sub: "Junction" },
  { x: 45, y: 35, label: "Banjar", sub: "Entry point" },
  { x: 62, y: 22, label: "Jibhi", sub: "Base camp" },
  { x: 75, y: 30, label: "Jalori Pass", sub: "2,960m" },
  { x: 88, y: 15, label: "Serolsar Lake", sub: "Hidden gem" },
];

export function TravelPathSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const pathProgress = useTransform(scrollYProgress, [0.1, 0.6], [0, 1]);
  const contentOpacity = useTransform(scrollYProgress, [0.05, 0.3], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f5f0e8] relative overflow-hidden py-28 lg:py-40"
    >
      {/* Dot pattern background */}
      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(44,35,24,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-14">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="w-8 h-px bg-amber-primary/60" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-amber-dark/50 uppercase">
              Itineraries
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              animate={inView ? { y: "0%" } : {}}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              className="font-serif text-[clamp(36px,6vw,80px)] font-bold text-forest leading-[0.92] tracking-[-0.02em] max-w-2xl"
            >
              How to actually
              <br />
              spend your time.
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — animated SVG path map */}
          <div className="relative">
            <svg
              viewBox="0 0 100 100"
              className="w-full max-w-lg"
              style={{ overflow: "visible" }}
            >
              {/* Grid lines */}
              {[20, 40, 60, 80].map((v) => (
                <line
                  key={`h${v}`}
                  x1="0"
                  y1={v}
                  x2="100"
                  y2={v}
                  stroke="rgba(44,35,24,0.06)"
                  strokeWidth="0.3"
                />
              ))}
              {[20, 40, 60, 80].map((v) => (
                <line
                  key={`v${v}`}
                  x1={v}
                  y1="0"
                  x2={v}
                  y2="100"
                  stroke="rgba(44,35,24,0.06)"
                  strokeWidth="0.3"
                />
              ))}

              {/* Dashed background path */}
              <motion.path
                d={`M ${pathPoints.map((p) => `${p.x},${p.y}`).join(" L ")}`}
                fill="none"
                stroke="rgba(196,123,58,0.15)"
                strokeWidth="0.8"
                strokeDasharray="2,2"
              />

              {/* Animated solid path */}
              <motion.path
                d={`M ${pathPoints.map((p) => `${p.x},${p.y}`).join(" L ")}`}
                fill="none"
                stroke="#c47b3a"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 2.5, delay: 0.4, ease: "easeInOut" }}
              />

              {/* Points */}
              {pathPoints.map((pt, i) => (
                <motion.g
                  key={pt.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.3, duration: 0.4 }}
                >
                  {/* Pulse ring */}
                  {i === pathPoints.length - 1 && (
                    <motion.circle
                      cx={pt.x}
                      cy={pt.y}
                      r={3}
                      fill="none"
                      stroke="#c47b3a"
                      strokeWidth="0.6"
                      animate={{ r: [3, 6, 3], opacity: [0.6, 0, 0.6] }}
                      transition={{ repeat: Infinity, duration: 2.5 }}
                    />
                  )}
                  {/* Main dot */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={i === pathPoints.length - 1 ? 2 : 1.2}
                    fill={i === pathPoints.length - 1 ? "#c47b3a" : "#8b6542"}
                  />
                  {/* Label — alternate up/down to avoid overlap */}
                  <text
                    x={pt.x + 2.5}
                    y={i % 2 === 0 ? pt.y - 2.5 : pt.y + 5}
                    fontSize="3.5"
                    fontFamily="Georgia, serif"
                    fill="rgba(44,35,24,0.7)"
                    fontWeight="600"
                  >
                    {pt.label}
                  </text>
                  <text
                    x={pt.x + 2.5}
                    y={i % 2 === 0 ? pt.y - 6 : pt.y + 8.5}
                    fontSize="2.5"
                    fontFamily="system-ui, sans-serif"
                    fill="rgba(44,35,24,0.35)"
                  >
                    {pt.sub}
                  </text>
                </motion.g>
              ))}
            </svg>

            {/* Legend */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.5 }}
              className="flex items-center gap-4 mt-4"
            >
              <div className="flex items-center gap-2 text-[11px] text-stone-soft">
                <div className="w-6 h-px bg-amber-primary" />
                Suggested route
              </div>
              <div className="flex items-center gap-2 text-[11px] text-stone-soft">
                <div className="w-2 h-2 rounded-full bg-amber-primary" />
                Key stop
              </div>
            </motion.div>
          </div>

          {/* Right — itinerary days */}
          {featured && (
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="bg-white rounded-2xl border border-brand-200 overflow-hidden mb-6"
              >
                {/* Header */}
                <div className="bg-brand-100 px-6 py-5 border-b border-brand-200">
                  <div className="text-[10px] font-bold tracking-[0.2em] text-amber-primary uppercase mb-1">
                    Sample itinerary
                  </div>
                  <h3 className="font-serif text-lg font-bold text-forest">
                    {featured.title}
                  </h3>
                  <p className="text-[12px] text-stone-soft mt-0.5">
                    {featured.duration} · {featured.style}
                  </p>
                </div>

                {/* Days */}
                <div className="p-6 flex flex-col gap-5">
                  {featured.days.map((day, i) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.12, duration: 0.6 }}
                      className="flex gap-4"
                    >
                      {/* Day number */}
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-amber-primary/10 border border-amber-primary/20 flex items-center justify-center font-serif text-sm font-bold text-amber-primary flex-shrink-0">
                          {day.day}
                        </div>
                        {i < featured.days.length - 1 && (
                          <div className="w-px flex-1 mt-1.5 bg-brand-200" />
                        )}
                      </div>

                      <div className="pb-4">
                        <h4 className="font-semibold text-[14px] text-forest mb-2">
                          {day.title}
                        </h4>
                        <ul className="flex flex-col gap-1.5">
                          {day.activities.slice(0, 2).map((act, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-[12px] text-stone-muted"
                            >
                              <span className="w-1 h-1 rounded-full bg-amber-primary/50 flex-shrink-0 mt-1.5" />
                              {act}
                            </li>
                          ))}
                          {day.activities.length > 2 && (
                            <li className="text-[11px] text-stone-soft pl-3">
                              +{day.activities.length - 2} more activities
                            </li>
                          )}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1 }}
              >
                <Link
                  href="/itineraries"
                  className="group flex items-center gap-2 text-[13px] font-semibold text-stone-muted hover:text-forest transition-colors"
                >
                  View all itineraries
                  <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
