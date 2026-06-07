"use client";

import { motion } from "framer-motion";
import {
  AnimatedSection,
  StaggerContainer,
  staggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VoiceCard } from "@/components/ui/VoiceCard";
import { useLanguage } from "@/context/LanguageContext";
import { ENGLISH_VOICES, VIETNAMESE_VOICES } from "@/lib/constants";

export function BeautifulVoicesSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="voices"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-charcoal/40 to-deep-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-premium-gold/3 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.voices.headline}
          subheadline={t.voices.subheadline}
          className="mb-16 sm:mb-20"
        />

        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-[0.2em] uppercase text-premium-gold mb-6"
          >
            {t.voices.vietnameseTitle}
          </motion.h3>
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {VIETNAMESE_VOICES.map((voice) => (
              <motion.div key={voice.id} variants={staggerItem}>
                <VoiceCard
                  voice={voice}
                  description={t.voices.descriptions[voice.id]}
                  playLabel={t.voices.playSample}
                  playingLabel={t.voices.playing}
                />
              </motion.div>
            ))}
          </StaggerContainer>
        </div>

        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-[0.2em] uppercase text-premium-gold mb-6"
          >
            {t.voices.englishTitle}
          </motion.h3>
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {ENGLISH_VOICES.map((voice) => (
              <motion.div key={voice.id} variants={staggerItem}>
                <VoiceCard
                  voice={voice}
                  description={t.voices.descriptions[voice.id]}
                  playLabel={t.voices.playSample}
                  playingLabel={t.voices.playing}
                />
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </AnimatedSection>
  );
}
