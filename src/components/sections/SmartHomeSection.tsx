"use client";

import { motion } from "framer-motion";
import {
  Blinds,
  Lightbulb,
  Mic,
  Plug,
  Shield,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  staggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { VOICE_COMMANDS } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Mic,
  Lightbulb,
  Plug,
  Blinds,
  Sparkles,
  Shield,
};

const FEATURE_ICONS = ["Mic", "Lightbulb", "Plug", "Blinds", "Sparkles", "Shield"];

export function SmartHomeSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="smart-home"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-charcoal/30 to-deep-black" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.smartHome.headline}
          subheadline={t.smartHome.subheadline}
          className="mb-12 sm:mb-16"
        />

        <div className="mb-16 sm:mb-20">
          <p className="text-center text-sm text-soft-white/40 mb-6 tracking-wide uppercase">
            {t.smartHome.trySaying}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {VOICE_COMMANDS.map((cmd, index) => (
              <motion.div
                key={cmd.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.03, y: -2 }}
                className="glass rounded-full px-5 py-3 flex items-center gap-2 cursor-default hover:border-premium-gold/20 transition-all"
              >
                <Mic className="h-3.5 w-3.5 text-premium-gold shrink-0" />
                <span className="text-sm text-soft-white/80 italic">
                  &ldquo;{cmd.command}&rdquo;
                </span>
                <span className="text-[10px] uppercase tracking-wider text-soft-white/30 ml-1">
                  {cmd.language === "vi" ? "VI" : "EN"}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.smartHome.features.map((feature, index) => {
            const Icon = iconMap[FEATURE_ICONS[index]] ?? Mic;
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-8 cursor-default group hover:border-premium-gold/20 hover:shadow-lg hover:shadow-premium-gold/5 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-premium-gold/10 flex items-center justify-center mb-6 group-hover:bg-premium-gold/20 transition-colors">
                  <Icon className="h-6 w-6 text-premium-gold" />
                </div>
                <h3 className="text-lg font-medium text-soft-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-soft-white/50 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  );
}
