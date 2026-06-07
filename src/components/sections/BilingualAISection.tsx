"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ChatConversation } from "@/components/ui/ChatConversation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { BILINGUAL_CONVERSATIONS } from "@/lib/constants";

export function BilingualAISection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="bilingual"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 premium-glow opacity-40" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.bilingual.headline}
          subheadline={t.bilingual.subheadline}
          className="mb-16 sm:mb-20"
        />

        <div className="space-y-6">
          {BILINGUAL_CONVERSATIONS.map((example, index) => (
            <ChatConversation
              key={example.id}
              example={example}
              index={index}
              youLabel={t.bilingual.you}
              assistantLabel={t.bilingual.assistant}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
