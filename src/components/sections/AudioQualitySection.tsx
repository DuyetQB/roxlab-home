"use client";

import { motion } from "framer-motion";
import {
  AnimatedSection,
  StaggerContainer,
  staggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SoundWave } from "@/components/ui/SoundWave";
import { useLanguage } from "@/context/LanguageContext";

export function AudioQualitySection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="audio"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 premium-glow opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.audio.headline}
          subheadline={t.audio.subheadline}
          className="mb-12"
        />

        <SoundWave className="mb-16" />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.audio.features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={staggerItem}
              className="glass rounded-2xl p-6 sm:p-8 hover:border-premium-gold/20 transition-all duration-500 group"
            >
              <div className="w-12 h-1 bg-premium-gold/60 mb-6 group-hover:w-16 transition-all duration-500" />
              <h3 className="text-lg font-medium text-soft-white mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-soft-white/50 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-gold rounded-2xl p-8 sm:p-10"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {t.audio.specs.map((spec) => (
              <div key={spec} className="text-center sm:text-left">
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <div className="w-2 h-2 rounded-full bg-premium-gold" />
                  <span className="text-sm sm:text-base text-soft-white/80">
                    {spec}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
