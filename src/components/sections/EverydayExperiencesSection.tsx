"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  AnimatedSection,
  StaggerContainer,
  staggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { USE_CASES } from "@/lib/constants";

export function EverydayExperiencesSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="absolute inset-0 premium-glow-bottom" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.experiences.headline}
          subheadline={t.experiences.subheadline}
          className="mb-16 sm:mb-20"
        />

        <StaggerContainer className="grid sm:grid-cols-2 gap-6">
          {USE_CASES.map((useCase) => {
            const localized = t.experiences.cases[useCase.id];
            return (
              <motion.div
                key={useCase.id}
                variants={staggerItem}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-default"
              >
                <Image
                  src={useCase.image}
                  alt={localized.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${useCase.gradient} to-deep-black/80`}
                />
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                  <p className="text-premium-gold text-sm font-medium tracking-wider uppercase mb-2">
                    {localized.subtitle}
                  </p>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-4 tracking-[-0.04em]">
                    {localized.title}
                  </h3>
                  <ul className="space-y-1">
                    {localized.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-sm text-soft-white/70 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-premium-gold/60" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  );
}
