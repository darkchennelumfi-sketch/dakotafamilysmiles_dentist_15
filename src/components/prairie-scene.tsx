import { ToothSunMark } from "@/components/logo";
import { cn } from "@/lib/utils";

function OrbitSeal() {
  return (
    <div className="relative size-[7.5rem] md:size-[8.5rem]">
      <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow" aria-hidden="true">
        <defs>
          <path
            id="seal-circle"
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          />
        </defs>
        <circle cx="60" cy="60" r="57" fill="#F7F1E6" />
        <circle cx="60" cy="60" r="49" fill="none" stroke="#123A32" strokeOpacity="0.25" strokeWidth="0.7" />
        <text fill="#123A32" fontSize="7.2" letterSpacing="2.1" fontFamily="var(--font-outfit), sans-serif" fontWeight="600">
          <textPath href="#seal-circle">DAKOTA FAMILY SMILES · BISMARCK ND ·</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <ToothSunMark className="size-14 text-pine md:size-16" />
      </div>
    </div>
  );
}

export function PrairieScene({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[30rem]", className)}>
      <div className="absolute -inset-3 arch border border-cream/15 md:-inset-4" aria-hidden="true" />
      <div className="absolute -right-4 -top-2 hidden h-24 w-px bg-cream/20 md:block" aria-hidden="true" />

      <div className="grain arch relative aspect-[4/5] overflow-hidden bg-[#efe0c5] shadow-[var(--shadow-deep)]">
        <svg viewBox="0 0 500 625" className="absolute inset-0 h-full w-full" role="img" aria-label="Illustration of a prairie sunrise with rolling hills and a smile arc">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F7E8CD" />
              <stop offset="55%" stopColor="#EFE2C9" />
              <stop offset="100%" stopColor="#D6E2D0" />
            </linearGradient>
            <radialGradient id="sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F4CD86" />
              <stop offset="70%" stopColor="#E0B264" />
              <stop offset="100%" stopColor="#D8A24C" />
            </radialGradient>
            <linearGradient id="hill-back" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7FA593" />
              <stop offset="100%" stopColor="#5E8878" />
            </linearGradient>
            <linearGradient id="hill-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2C5C4F" />
              <stop offset="100%" stopColor="#1C4A40" />
            </linearGradient>
            <linearGradient id="hill-front" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#123A32" />
              <stop offset="100%" stopColor="#0D211D" />
            </linearGradient>
          </defs>

          <rect width="500" height="625" fill="url(#sky)" />
          <circle cx="335" cy="205" r="112" fill="url(#sun)" />
          <circle cx="335" cy="205" r="136" fill="none" stroke="#BF5B36" strokeOpacity="0.32" strokeWidth="1" />
          <circle cx="335" cy="205" r="160" fill="none" stroke="#123A32" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="2 7" />

          <g stroke="#123A32" strokeOpacity="0.35" fill="none" strokeWidth="1.1" strokeLinecap="round">
            <path d="M96 128q9-9 18 0" />
            <path d="M116 142q7-7 14 0" />
          </g>

          <path d="M-20 405C70 350 140 360 222 392c82 32 158 20 298-38v291H-20Z" fill="url(#hill-back)" />
          <path d="M-20 452c104-48 176-34 256 0 74 31 148 30 284-26v219H-20Z" fill="url(#hill-mid)" />
          <path d="M-20 512c96-35 182-22 258 6 70 25 164 22 282-18v145H-20Z" fill="url(#hill-front)" />

          <g fill="none" strokeLinecap="round">
            <path d="M96 456c58 44 250 44 308 0" stroke="#F7F1E6" strokeWidth="2.2" strokeDasharray="1 9" opacity="0.85" />
            <path d="M118 468c50 34 214 34 264 0" stroke="#E0B264" strokeWidth="1.4" strokeDasharray="1 7" opacity="0.8" />
          </g>

          <g transform="translate(70 500)">
            <circle cx="0" cy="0" r="26" fill="#BF5B36" />
            <path
              d="M0-13c-3.4 0-4.9 1.9-7.8 1.9-2.5 0-4-1.5-5.4 0-1.3 1.4-2 5.3-1.1 8.9.9 3.6 2.3 6.4 3.8 8.4 1.1 1.5 2.5 1.1 3-.8l.8-3.1c.4-1.5 1.1-2.3 2.4-2.3h8.6c1.3 0 2 .8 2.4 2.3l.8 3.1c.5 1.9 1.9 2.3 3 .8 1.5-2 2.9-4.8 3.8-8.4.9-3.6.2-7.5-1.1-8.9-1.4-1.5-2.9 0-5.4 0-2.9 0-4.4-1.9-7.8-1.9Z"
              fill="#F7F1E6"
              transform="translate(0 -1)"
            />
          </g>

          <g fill="#F7F1E6" fontFamily="var(--font-outfit), sans-serif" fontSize="9.5" letterSpacing="3.4" fontWeight="600" opacity="0.82">
            <text x="96" y="585">BISMARCK</text>
            <text x="212" y="585">NORTH DAKOTA</text>
          </g>
          <line x1="96" y1="596" x2="340" y2="596" stroke="#F7F1E6" strokeOpacity="0.25" />
        </svg>
      </div>

      <div className="absolute -left-3 top-8 animate-float md:-left-10 md:top-14">
        <div className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-cream/15 bg-ink/90 px-4 py-2.5 shadow-lg">
          <span className="size-2 rounded-full bg-gold shadow-[0_0_0_4px_rgba(224,178,100,0.18)]" />
          <span className="text-[0.63rem] font-semibold uppercase tracking-[0.17em] text-cream">
            Accepting new patients
          </span>
        </div>
      </div>

      <div className="absolute -bottom-6 -right-3 md:-right-8">
        <OrbitSeal />
      </div>

      <div className="glass-light absolute bottom-16 -left-4 max-w-[11.5rem] rounded-2xl p-4 shadow-[var(--shadow-lift)] md:-left-12">
        <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ink/65">
          You&apos;ll find us at
        </p>
        <p className="mt-2 font-display text-[0.98rem] leading-snug tracking-[-0.02em] text-ink">
          4204 Boulder Ridge Rd., #140
        </p>
        <p className="mt-1 text-[0.72rem] text-ink/65">Bismarck, ND 58503</p>
      </div>
    </div>
  );
}
