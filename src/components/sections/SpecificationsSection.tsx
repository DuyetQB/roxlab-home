"use client";

import { motion } from "framer-motion";
import {
  AnimatedSection,
  StaggerContainer,
  staggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const SPEC_KEYS = [
  "dimensions",
  "weight",
  "connectivity",
  "voiceAssistant",
  "multiRoom",
  "powerOutput",
  "protocols",
  "frequency",
  "processor",
  "powerInput",
] as const;

export function SpecificationsSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="specs"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 premium-glow opacity-30" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.specs.headline}
          subheadline={t.specs.subheadline}
          className="mb-16"
        />

        <StaggerContainer className="glass rounded-2xl divide-y divide-soft-white/10 overflow-hidden">
          {SPEC_KEYS.map((key) => {
            const spec = t.specs.items[key];
            return (
              <motion.div
                key={key}
                variants={staggerItem}
                className="flex flex-col sm:flex-row sm:items-center justify-between px-6 sm:px-8 py-5 sm:py-6 hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-sm text-soft-white/50 mb-1 sm:mb-0">
                  {spec.label}
                </span>
                <span className="text-sm sm:text-base text-soft-white font-medium text-left sm:text-right">
                  {spec.value}
                </span>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  );
}
