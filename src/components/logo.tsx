import Link from "next/link";
import { cn } from "@/lib/utils";

export function ToothSunMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      className={cn("size-10", className)}
      fill="none"
    >
      <circle cx="22" cy="22" r="21" fill="currentColor" />
      <circle cx="22" cy="22" r="15.5" stroke="#E0B264" strokeWidth="0.9" strokeDasharray="1 3.2" opacity="0.9" />
      <path
        d="M22 12.4c-2.7 0-3.9 1.5-6.2 1.5-2 0-3.2-1.2-4.3 0-1 1.1-1.6 4.2-.9 7.1.7 2.9 1.8 5.1 3 6.7.9 1.2 2 .9 2.4-.6l.6-2.5c.3-1.2.9-1.8 1.9-1.8s1.6.6 1.9 1.8l.6 2.5c.4 1.5 1.5 1.8 2.4.6 1.2-1.6 2.3-3.8 3-6.7.7-2.9.1-6-.9-7.1-1.1-1.2-2.3 0-4.3 0-2.3 0-3.5-1.5-6.2-1.5Z"
        fill="#F7F1E6"
      />
      <circle cx="22" cy="22" r="20.5" stroke="#F7F1E6" strokeOpacity="0.16" />
    </svg>
  );
}

export function Logo({
  className,
  dark = false,
  compact = false,
}: {
  className?: string;
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex shrink-0 items-center gap-3 whitespace-nowrap", className)}
    >
      <ToothSunMark
        className={cn(
          "size-10 shrink-0 text-pine transition-transform duration-500 group-hover:rotate-6 md:size-11",
          dark && "text-cream",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] tracking-[-0.04em] md:text-[1.5rem]",
            dark ? "text-cream" : "text-ink",
          )}
        >
          Dakota
          {!compact && <span className="italic-accent"> Family</span>}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.52rem] font-semibold uppercase tracking-[0.34em]",
            dark ? "text-cream/65" : "text-ink/65",
          )}
        >
          {compact ? "Family Smiles" : "Smiles · Bismarck, ND"}
        </span>
      </span>
    </Link>
  );
}
