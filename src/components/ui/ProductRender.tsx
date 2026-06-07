"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PRODUCT_IMAGE } from "@/lib/constants";

interface ProductRenderProps {
  className?: string;
  priority?: boolean;
  alt?: string;
}

export function ProductRender({
  className = "",
  priority = true,
  alt = "RoxLab Home smart speaker",
}: ProductRenderProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      animate={{ y: [0, -15, 0] }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[85%] h-[70%] rounded-full bg-premium-gold/10 blur-[90px] animate-pulse-glow" />
        <div className="absolute w-[50%] h-[50%] rounded-full bg-sky-400/5 blur-[70px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[420px] sm:max-w-[480px] lg:max-w-[520px]">
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[65%] h-10 bg-black/50 rounded-[50%] blur-2xl" />

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-soft-white/10 shadow-2xl shadow-black/60"
        >
          <Image
            src={PRODUCT_IMAGE}
            alt={alt}
            width={1024}
            height={683}
            priority={priority}
            className="w-full h-auto object-cover"
            sizes="(max-width: 768px) 90vw, 520px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-black/20 via-transparent to-premium-gold/5 pointer-events-none" />
        </motion.div>
      </div>
    </motion.div>
  );
}
