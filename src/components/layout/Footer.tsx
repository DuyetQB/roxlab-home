"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  const { t } = useLanguage();

  const productLinks = [
    { label: t.footer.links.vietnameseVoices, href: "#voices" },
    { label: t.footer.links.bilingualAi, href: "#bilingual" },
    { label: t.footer.links.smartHome, href: "#smart-home" },
    { label: t.footer.links.compare, href: "#compare" },
    { label: t.footer.links.pricing, href: "#pricing" },
  ];

  const supportLinks = [
    { label: t.footer.links.faq, href: "#faq" },
    { label: t.footer.links.contact, href: "#" },
    { label: t.footer.links.warranty, href: "#faq" },
    { label: t.footer.links.returns, href: "#faq" },
  ];

  const legalLinks = [
    { label: t.footer.links.privacy, href: "#" },
    { label: t.footer.links.terms, href: "#" },
  ];

  return (
    <footer className="relative border-t border-soft-white/10 bg-charcoal/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-premium-gold/10 border border-premium-gold/20 flex items-center justify-center">
                <span className="text-white font-heading text-sm font-extrabold">
                  R
                </span>
              </div>
              <span className="font-heading text-sm font-bold">RoxLab Home</span>
            </Link>
            <p className="text-sm text-soft-white/40 leading-relaxed max-w-xs">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-soft-white mb-4">
              {t.footer.product}
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-soft-white/40 hover:text-soft-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-soft-white mb-4">
              {t.footer.support}
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-soft-white/40 hover:text-soft-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-soft-white mb-4">
              {t.footer.legal}
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-soft-white/40 hover:text-soft-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-soft-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-soft-white/30">
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <div className="flex items-center gap-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-soft-white/30 hover:text-premium-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
