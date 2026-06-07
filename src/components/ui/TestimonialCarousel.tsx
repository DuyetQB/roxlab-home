"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Testimonial } from "@/lib/types";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  prevLabel?: string;
  nextLabel?: string;
}

export function TestimonialCarousel({
  testimonials,
  prevLabel = "Previous testimonial",
  nextLabel = "Next testimonial",
}: TestimonialCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setCurrent(
        (prev) =>
          (prev + newDirection + testimonials.length) % testimonials.length
      );
    },
    [testimonials.length]
  );

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const testimonial = testimonials[current];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden min-h-[280px] flex items-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full text-center px-4"
          >
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-premium-gold text-premium-gold"
                />
              ))}
            </div>
            <blockquote className="font-heading text-xl sm:text-2xl lg:text-[28px] font-bold text-white leading-snug tracking-[-0.03em] mb-8">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <div>
              <p className="text-lg font-medium text-soft-white">
                {testimonial.name}
              </p>
              <p className="text-sm text-soft-white/50 mt-1">
                {testimonial.role} · {testimonial.focus}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={() => paginate(-1)}
          className="p-2 rounded-full border border-soft-white/10 hover:border-premium-gold/30 hover:bg-premium-gold/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
          aria-label={prevLabel}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-8 bg-premium-gold"
                  : "w-2 bg-soft-white/20 hover:bg-soft-white/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => paginate(1)}
          className="p-2 rounded-full border border-soft-white/10 hover:border-premium-gold/30 hover:bg-premium-gold/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
          aria-label={nextLabel}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
