import { en } from "./en";
import type { Locale, Translations } from "./types";
import { vi } from "./vi";

export type { Locale, Translations } from "./types";

const translations: Record<Locale, Translations> = { en, vi };

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}

export const LOCALES: Locale[] = ["vi", "en"];

export const LOCALE_STORAGE_KEY = "roxlab-locale";

export function detectLocale(): Locale {
  if (typeof window === "undefined") return "vi";
  const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
  if (stored === "en" || stored === "vi") return stored;
  const browserLang = navigator.language.toLowerCase();
  return browserLang.startsWith("vi") ? "vi" : "en";
}
