"use client";

import { motion } from "framer-motion";
import {
  AudioLines,
  Home,
  Languages,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  staggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const CARD_ICONS: LucideIcon[] = [
  MessageCircle,
  AudioLines,
  Languages,
  Home,
];

export function VietnameseFamiliesSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="vietnamese-families"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-charcoal/30 to-deep-black" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.vietnameseFamilies.headline}
          subheadline={t.vietnameseFamilies.subheadline}
          className="mb-16 sm:mb-20"
        />

        <StaggerContainer className="grid sm:grid-cols-2 gap-6">
          {t.vietnameseFamilies.cards.map((card, index) => {
            const Icon = CARD_ICONS[index] ?? MessageCircle;
            return (
              <motion.div
                key={card.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="glass-gold rounded-2xl p-8 group hover:border-premium-gold/25 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-premium-gold/10 flex items-center justify-center mb-6 group-hover:bg-premium-gold/20 transition-colors">
                  <Icon className="h-6 w-6 text-premium-gold" />
                </div>
                <h3 className="text-xl font-medium text-soft-white mb-3">
                  {card.title}
                </h3>
                <p className="text-soft-white/50 leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  );
}
