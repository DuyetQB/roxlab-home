"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { GALLERY_ITEMS } from "@/lib/constants";

const aspectClasses = {
  tall: "row-span-2",
  wide: "col-span-2",
  square: "",
};

export function ProductShowcaseSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection
      id="gallery"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-charcoal/40 to-deep-black" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headline={t.gallery.headline}
          subheadline={t.gallery.subheadline}
          className="mb-16 sm:mb-20"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] sm:auto-rows-[240px]">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${aspectClasses[item.aspect]}`}
            >
              <Image
                src={item.image}
                alt={t.gallery.items[item.id]}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm font-medium text-soft-white">
                  {t.gallery.items[item.id]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
