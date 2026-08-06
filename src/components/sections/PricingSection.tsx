"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { ORDER_URL, PRODUCT } from "@/lib/constants";

export function PricingSection() {
  const { t } = useLanguage();

  const handleOrder = () => {
    window.open(ORDER_URL, "_blank", "noopener,noreferrer");
  };
  return (
    <AnimatedSection
      id="pricing"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 premium-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-premium-gold/5 rounded-full blur-[150px]" />

      <div className="relative max-w-lg mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-gold rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-20 h-20 border-t border-l border-premium-gold/20 rounded-tl-3xl" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-premium-gold/20 rounded-br-3xl" />

          <p className="text-premium-gold text-sm font-medium tracking-[0.2em] uppercase mb-4">
            {t.pricing.badge}
          </p>

          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-2 tracking-[-0.04em]">
            {PRODUCT.name}
          </h2>

          <div className="my-8">
            <span className="font-heading text-5xl sm:text-6xl font-extrabold text-white tracking-[-0.04em]">
              ${PRODUCT.price}
            </span>
            <span className="text-soft-white/40 ml-2">USD</span>
          </div>

          <ul className="space-y-4 mb-10 text-left max-w-xs mx-auto">
            {t.pricing.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 text-soft-white/70"
              >
                <div className="w-5 h-5 rounded-full bg-premium-gold/20 flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-premium-gold" />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleOrder}
          >
            {t.pricing.orderNow}
          </Button>

          <p className="mt-6 text-xs text-soft-white/30">{t.pricing.footer}</p>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
