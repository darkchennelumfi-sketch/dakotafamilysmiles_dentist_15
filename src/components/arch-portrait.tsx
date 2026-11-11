import { cn } from "@/lib/utils";

const tones = {
  sage: {
    wash: "from-[#cfe0d3] via-[#a9c3b0] to-[#6f9180]",
    ink: "text-pine",
    ring: "border-pine/20",
    chip: "bg-pine text-cream",
  },
  clay: {
    wash: "from-[#efd2c3] via-[#d99a7c] to-[#bf5b36]",
    ink: "text-[#5b2413]",
    ring: "border-[#5b2413]/20",
    chip: "bg-[#5b2413] text-cream",
  },
  gold: {
    wash: "from-[#f4e3c3] via-[#e0b264] to-[#c08b3e]",
    ink: "text-[#4a3213]",
    ring: "border-[#4a3213]/20",
    chip: "bg-[#4a3213] text-cream",
  },
} as const;

export function ArchPortrait({
  initials,
  name,
  role,
  tone = "sage",
  className,
}: {
  initials: string;
  name: string;
  role: string;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const palette = tones[tone];
  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-md border border-sand bg-sand",
        className,
      )}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-b", palette.wash)} />
      <div className="grain absolute inset-0 opacity-70" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 375" fill="none" aria-hidden="true">
        <circle cx="150" cy="132" r="88" stroke="#123A32" strokeOpacity="0.16" />
        <circle cx="150" cy="132" r="112" stroke="#123A32" strokeOpacity="0.1" strokeDasharray="2 6" />
        <path d="M62 300c44-30 132-30 176 0" stroke="#123A32" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="1 6" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-16">
        <span
          className={cn(
            "font-display text-[5.5rem] leading-none tracking-[-0.07em] md:text-[6.5rem]",
            palette.ink,
          )}
        >
          {initials}
        </span>
        <span className={cn("mt-4 h-px w-16", "bg-current opacity-25", palette.ink)} />
      </div>
      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
        <div>
          <p className={cn("font-display text-lg leading-tight tracking-[-0.03em]", palette.ink)}>
            {name}
          </p>
          <p className={cn("mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] opacity-60", palette.ink)}>
            {role}
          </p>
        </div>
        <span className={cn("grid size-8 place-items-center rounded-full text-[0.6rem]", palette.chip)}>
          ↗
        </span>
      </div>
      <div className={cn("absolute inset-3 rounded-t-[999px] rounded-b-sm border", palette.ring)} />
    </div>
  );
}
