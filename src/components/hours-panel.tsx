"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { practice } from "@/lib/site";
import { cn } from "@/lib/utils";

function parseTime(value: string) {
  const match = value.match(/(\d+):(\d+)\s*(a\.m\.|p\.m\.)/);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3];
  if (period === "p.m." && hour !== 12) hour += 12;
  if (period === "a.m." && hour === 12) hour = 0;
  return hour * 60 + minute;
}

export function HoursPanel({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const [today, setToday] = useState<number | null>(null);
  const [openNow, setOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const now = new Date();
    const index = now.getDay();
    setToday(index === 0 ? 6 : index - 1);
    const entry = practice.hours[index === 0 ? 6 : index - 1];
    if (!entry?.opens || !entry.closes) {
      setOpenNow(false);
      return;
    }
    const minutes = now.getHours() * 60 + now.getMinutes();
    const opens = parseTime(entry.opens);
    const closes = parseTime(entry.closes);
    setOpenNow(opens !== null && closes !== null && minutes >= opens && minutes < closes);
  }, []);

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-sand bg-paper", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-sand px-5 py-4">
        <div className="flex items-center gap-2.5">
          <Clock className="size-4 text-clay" aria-hidden="true" />
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/65">
            Office hours
          </p>
        </div>
        {openNow !== null ? (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em]",
              openNow ? "bg-sage/40 text-pine" : "bg-ink/[0.06] text-ink/65",
            )}
          >
            <span className={cn("size-1.5 rounded-full", openNow ? "bg-sage-deep" : "bg-ink/30")} />
            {openNow ? "Open now" : "Closed now"}
          </span>
        ) : null}
      </div>
      <dl className="divide-y divide-sand/70">
        {practice.hours.map((entry, index) => (
          <div
            key={entry.day}
            className={cn(
              "flex items-baseline justify-between gap-4 px-5 py-2.5 text-sm",
              today === index && "bg-sage/15",
            )}
          >
            <dt
              className={cn(
                "flex items-center gap-2",
                today === index ? "font-medium text-ink" : "text-ink/65",
              )}
            >
              {entry.day}
              {today === index ? (
                <span className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-clay">
                  Today
                </span>
              ) : null}
            </dt>
            <dd
              className={cn(
                "tabular-nums",
                entry.display === "Closed" ? "text-ink/65" : "text-ink/75",
                today === index && "font-medium text-ink",
              )}
            >
              {entry.display}
            </dd>
          </div>
        ))}
      </dl>
      {!compact ? (
        <p className="border-t border-sand px-5 py-3 text-[0.68rem] leading-relaxed text-ink/65">
          Hours are shown as listed by the practice. Call ahead on holidays.
        </p>
      ) : null}
    </div>
  );
}
