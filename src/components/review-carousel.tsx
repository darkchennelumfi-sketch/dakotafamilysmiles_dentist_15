"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { reviews } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ReviewCarousel({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = useCallback((next: number) => {
    setIndex((next + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const review = reviews[index];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-cream/12 bg-cream/[0.045] p-6 backdrop-blur-sm md:p-10",
        className,
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Patient reviews"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(index + 1);
        if (event.key === "ArrowLeft") go(index - 1);
      }}
    >
      <Quote className="size-8 text-gold/55" aria-hidden="true" />
      <div className="mt-5 min-h-[13rem] md:min-h-[11rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote className="font-display text-[1.35rem] leading-[1.32] tracking-[-0.025em] text-cream md:text-[1.8rem]">
              “{review.quote}”
            </blockquote>
            <p className="mt-6 flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream/65">
              <span className="h-px w-8 bg-gold/50" />
              {review.name}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-cream/10 pt-5">
        <div className="flex items-center gap-2">
          {reviews.map((item, dotIndex) => (
            <button
              key={item.name}
              type="button"
              onClick={() => go(dotIndex)}
              aria-label={`Show review from ${item.name}`}
              aria-current={dotIndex === index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                dotIndex === index ? "w-7 bg-gold" : "w-1.5 bg-cream/25 hover:bg-cream/50",
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="grid size-9 place-items-center rounded-full border border-cream/20 text-cream/70 transition hover:border-cream/50 hover:text-cream"
            aria-label="Previous review"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="grid size-9 place-items-center rounded-full border border-cream/20 text-cream/70 transition hover:border-cream/50 hover:text-cream"
            aria-label="Next review"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
