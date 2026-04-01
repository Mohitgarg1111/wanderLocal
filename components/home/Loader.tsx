"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

const words = ["Mountains.", "Rivers.", "Villages.", "Locals.", "WanderLocal."];

export function Loader({ onComplete }: LoaderProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (wordIndex < words.length - 1) {
      const t = setTimeout(() => setWordIndex((i) => i + 1), 1000);
            return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setIsVisible(false), 1200);
      return () => clearTimeout(t);
    }
  }, [wordIndex]);

  return (
    <AnimatePresence mode="wait" onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0e0b07]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Grain overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
              backgroundSize: "128px 128px",
            }}
          />

          {/* Counter */}
          <motion.div
            className="absolute top-8 right-10 font-mono text-[11px] tracking-widest text-white/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {String(Math.round((wordIndex / (words.length - 1)) * 100)).padStart(3, "0")}
          </motion.div>

          {/* Word area */}
          <div className="relative h-[120px] w-full max-w-4xl overflow-hidden px-6">
  <AnimatePresence mode="wait">
    <motion.div
      key={words[wordIndex]}
      className="absolute inset-0 flex items-center justify-center"
      initial={{ y: 28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -20, opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
    >
      <p className="text-center font-serif text-4xl tracking-tight text-white sm:text-5xl md:text-6xl">
        {words[wordIndex]}
      </p>
    </motion.div>
  </AnimatePresence>
</div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/5">
            <motion.div
              className="h-full bg-amber-400/80"
              initial={{ width: "0%" }}
              animate={{
                width: `${((wordIndex + 1) / words.length) * 100}%`,
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>

          {/* Brand mark */}
          <motion.div
            className="absolute bottom-8 left-10 font-serif text-xs uppercase tracking-[0.3em] text-white/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            WanderLocal
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}