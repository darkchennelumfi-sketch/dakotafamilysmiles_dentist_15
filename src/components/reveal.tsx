"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { useScrollReveal } from "@/lib/use-scroll-reveal";

export function Reveal({
  children,
  className,
  id,
  delay = 0,
  y = 22,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const { ref, state } = useScrollReveal<HTMLDivElement>({ once });
  const hidden = state === "hidden";

  return (
    <motion.div
      ref={ref}
      id={id}
      className={className}
      initial={false}
      animate={hidden ? { opacity: 0, y } : { opacity: 1, y: 0 }}
      transition={
        hidden
          ? { duration: 0 }
          : { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
