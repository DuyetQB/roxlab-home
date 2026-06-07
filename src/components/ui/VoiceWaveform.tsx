"use client";

import { motion } from "framer-motion";

interface VoiceWaveformProps {
  isPlaying?: boolean;
  barCount?: number;
  className?: string;
}

export function VoiceWaveform({
  isPlaying = false,
  barCount = 12,
  className = "",
}: VoiceWaveformProps) {
  return (
    <div
      className={`flex items-center justify-center gap-[2px] h-8 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: barCount }).map((_, i) => {
        const baseHeight = 4 + ((i * 3) % 12);
        const activeHeight = 8 + ((i * 5) % 16);

        return (
          <motion.div
            key={i}
            className="w-[3px] rounded-full bg-premium-gold/70"
            animate={
              isPlaying
                ? {
                    height: [baseHeight, activeHeight, baseHeight + 2, activeHeight * 0.6, baseHeight],
                  }
                : { height: baseHeight }
            }
            transition={
              isPlaying
                ? {
                    duration: 0.8 + (i % 4) * 0.15,
                    repeat: Infinity,
                    delay: i * 0.06,
                    ease: "easeInOut",
                  }
                : { duration: 0.3 }
            }
          />
        );
      })}
    </div>
  );
}
