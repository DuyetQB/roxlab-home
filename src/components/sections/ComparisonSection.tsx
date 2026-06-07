"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

function CellValue({ value, positive }: { value: string; positive?: boolean }) {
  const isCheck = value.includes("✓");
  const isCross = value.includes("✗");

  if (isCheck) {
    return (
      <span className="inline-flex items-center gap-1.5 text-premium-gold">
        <Check className="h-4 w-4" />
        {value.replace("✓", "").trim() || "Yes"}
      </span>
    );
  }

  if (isCross) {
    return (
      <span className="inline-flex items-center gap-1.5 text-soft-white/30">
        <X className="h-4 w-4" />
        No
      </span>
    );
  }

  return (
    <span className={positive ? "text-soft-white/80" : "text-soft-white/40"}>
      {value}
    </span>
  );
}

export function ComparisonSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="compare"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 premium-glow opacity-30" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.compare.headline}
          subheadline={t.compare.subheadline}
          className="mb-16"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl overflow-hidden"
        >
          <div className="hidden sm:block">
            <div className="grid grid-cols-3 gap-4 px-6 py-5 border-b border-soft-white/10 bg-charcoal/50">
              <div className="text-sm font-medium text-soft-white/50">
                {t.compare.feature}
              </div>
              <div className="text-sm font-medium text-premium-gold text-center">
                {t.compare.roxlabHome}
              </div>
              <div className="text-sm font-medium text-soft-white/50 text-center">
                {t.compare.typical}
              </div>
            </div>

            {t.compare.rows.map((row, index) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="grid grid-cols-3 gap-4 px-6 py-4 border-b border-soft-white/5 last:border-0 hover:bg-white/[0.02] transition-colors items-center"
              >
                <div className="text-sm text-soft-white/80">{row.feature}</div>
                <div className="text-sm text-center">
                  <CellValue value={row.roxlab} positive />
                </div>
                <div className="text-sm text-center">
                  <CellValue
                    value={row.typical}
                    positive={!row.typical.includes("✗") && row.typical !== "Limited" && row.typical !== "Một phần" && row.typical !== "Partial"}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="sm:hidden divide-y divide-soft-white/10">
            {t.compare.rows.map((row) => (
              <div key={row.feature} className="px-5 py-4">
                <p className="text-sm font-medium text-soft-white mb-3">
                  {row.feature}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-premium-gold mb-1">
                      {t.compare.roxlabHome}
                    </p>
                    <div className="text-sm">
                      <CellValue value={row.roxlab} positive />
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-soft-white/40 mb-1">
                      {t.compare.typical}
                    </p>
                    <div className="text-sm">
                      <CellValue value={row.typical} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
