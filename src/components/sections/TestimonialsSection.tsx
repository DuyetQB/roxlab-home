"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCarousel } from "@/components/ui/TestimonialCarousel";
import { useLanguage } from "@/context/LanguageContext";

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-charcoal/30 to-deep-black" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.testimonials.headline}
          subheadline={t.testimonials.subheadline}
          className="mb-16 sm:mb-20"
        />

        <TestimonialCarousel
          testimonials={t.testimonials.items.map((item, i) => ({
            id: String(i + 1),
            ...item,
            rating: 5,
          }))}
          prevLabel={t.testimonials.prev}
          nextLabel={t.testimonials.next}
        />
      </div>
    </AnimatedSection>
  );
}
