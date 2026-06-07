"use client";

import { motion } from "framer-motion";

interface SoundWaveProps {
  barCount?: number;
  className?: string;
}

export function SoundWave({ barCount = 32, className = "" }: SoundWaveProps) {
  return (
    <div
      className={`flex items-end justify-center gap-[3px] h-24 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: barCount }).map((_, i) => {
        const height = 20 + Math.sin(i * 0.5) * 30 + ((i * 7) % 20);
        const delay = i * 0.05;
        const duration = 1.5 + (i % 5) * 0.1;

        return (
          <motion.div
            key={i}
            className="w-1 rounded-full bg-gradient-to-t from-premium-gold/40 to-premium-gold"
            initial={{ height: 8 }}
            animate={{
              height: [8, height, 12, height * 0.7, 8],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}
