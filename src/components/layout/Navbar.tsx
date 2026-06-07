"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

const NAV_HREFS = [
  { key: "design" as const, href: "#design" },
  { key: "audio" as const, href: "#audio" },
  { key: "voices" as const, href: "#voices" },
  { key: "smartHome" as const, href: "#smart-home" },
  { key: "compare" as const, href: "#compare" },
  { key: "faq" as const, href: "#faq" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const backgroundOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const { toggleCart, itemCount } = useCart();
  const { t } = useLanguage();

  const navLabels = {
    design: t.nav.design,
    audio: t.nav.audio,
    voices: t.nav.voices,
    smartHome: t.nav.smartHome,
    compare: t.nav.compare,
    faq: t.nav.faq,
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isScrolled ? "glass" : ""
        }`}
      >
        <motion.div
          style={{ opacity: backgroundOpacity }}
          className="absolute inset-0 bg-deep-black/80 backdrop-blur-xl"
        />

        <nav
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="flex items-center gap-2 group shrink-0"
            aria-label="RoxLab Home"
          >
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-white/15 transition-colors">
              <span className="text-white font-heading text-sm font-extrabold">
                R
              </span>
            </div>
            <span className="font-heading text-sm font-bold tracking-[-0.02em] hidden sm:block">
              RoxLab Home
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_HREFS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-white/60 hover:text-white transition-colors"
                >
                  {navLabels[link.key]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher className="hidden sm:inline-flex" />

            <button
              onClick={toggleCart}
              className="relative p-2.5 rounded-full hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
              aria-label={`${t.nav.cart}, ${itemCount}`}
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-premium-gold text-deep-black text-xs font-bold flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </button>

            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2.5 rounded-full hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
              aria-label={isMobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <motion.div
        initial={false}
        animate={
          isMobileOpen
            ? { opacity: 1, pointerEvents: "auto" as const }
            : { opacity: 0, pointerEvents: "none" as const }
        }
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-30 lg:hidden"
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
        <motion.nav
          initial={{ x: "100%" }}
          animate={{ x: isMobileOpen ? 0 : "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="absolute top-0 right-0 h-full w-[280px] bg-charcoal border-l border-soft-white/10 pt-24 px-6"
          aria-label="Mobile navigation"
        >
          <div className="mb-6">
            <LanguageSwitcher />
          </div>
          <ul className="space-y-1">
            {NAV_HREFS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-3 text-lg text-soft-white/70 hover:text-soft-white transition-colors border-b border-soft-white/5"
                >
                  {navLabels[link.key]}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#pricing"
                onClick={() => setIsMobileOpen(false)}
                className="block py-3 text-lg text-premium-gold font-medium"
              >
                {t.nav.buyNow}
              </a>
            </li>
          </ul>
        </motion.nav>
      </motion.div>
    </>
  );
}
