"use client";

import { useEffect, useState } from "react";

import { useScrollReveal } from "@/lib/use-scroll-reveal";

export function CountUp({
  value,
  suffix = "",
  duration = 1300,
  className,
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const { ref, state } = useScrollReveal<HTMLSpanElement>({
    rootMargin: "100000px 0px -40px 0px",
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (state !== "shown") return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const next = Math.min(Math.max((now - start) / duration, 0), 1);
      setProgress(1 - Math.pow(1 - next, 3));
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [state, duration]);

  // The real value is shown until the counter is known to be below the fold.
  const display = state === "static" ? value : Math.round(value * progress);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
