"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  AnimatedSection,
  StaggerContainer,
  staggerItem,
} from "@/components/ui/AnimatedSection";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { DESIGN_HIGHLIGHTS, PRODUCT_IMAGE } from "@/lib/constants";

export function PremiumDesignSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="design"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-charcoal/50 to-deep-black" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.design.headline}
          subheadline={t.design.subheadline}
          className="mb-16 sm:mb-24"
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-16 sm:mb-24">
          <ImageReveal
            src={PRODUCT_IMAGE}
            alt={t.design.headline}
            className="aspect-[4/5] lg:aspect-square"
            priority
          />

          <StaggerContainer className="space-y-8">
            {DESIGN_HIGHLIGHTS.map((item, index) => (
              <motion.div key={item.image} variants={staggerItem}>
                <div className="flex gap-6 items-start group">
                  <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden glass group-hover:border-premium-gold/20 transition-colors">
                    <Image
                      src={item.image}
                      alt={t.design.highlights[index].title}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-soft-white mb-2">
                      {t.design.highlights[index].title}
                    </h3>
                    <p className="text-soft-white/50 leading-relaxed">
                      {t.design.highlights[index].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <ImageReveal
            src="/images/design-detail-1.svg"
            alt={t.design.highlights[0].title}
            className="aspect-[16/10]"
          />
          <ImageReveal
            src="/images/design-detail-2.svg"
            alt={t.design.highlights[1].title}
            className="aspect-[16/10]"
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
