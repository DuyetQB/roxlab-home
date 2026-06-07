"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const FAQ_IDS = [
  "shipping",
  "warranty",
  "returns",
  "compatibility",
  "voice",
  "privacy",
] as const;

export function FAQSection() {
  const { t } = useLanguage();

  const items = FAQ_IDS.map((id) => ({
    id,
    question: t.faq.items[id].question,
    answer: t.faq.items[id].answer,
  }));

  return (
    <AnimatedSection
      id="faq"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black to-charcoal/50" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.faq.headline}
          subheadline={t.faq.subheadline}
          className="mb-12"
        />

        <Accordion items={items} />
      </div>
    </AnimatedSection>
  );
}
