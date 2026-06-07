"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();

  const options: { value: Locale; label: string }[] = [
    { value: "vi", label: "VI" },
    { value: "en", label: "EN" },
  ];

  return (
    <div
      className={`inline-flex items-center rounded-full glass p-0.5 ${className}`}
      role="group"
      aria-label={t.language.label}
    >
      {options.map((option) => {
        const isActive = locale === option.value;
        return (
          <button
            key={option.value}
            onClick={() => setLocale(option.value)}
            className={`relative px-3 py-1.5 text-xs font-semibold tracking-wide rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold ${
              isActive
                ? "bg-premium-gold text-deep-black shadow-sm"
                : "text-soft-white/50 hover:text-soft-white"
            }`}
            aria-pressed={isActive}
            aria-label={option.value === "vi" ? t.language.vi : t.language.en}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
