import { ToothSunMark } from "@/components/logo";
import { allTreatments } from "@/lib/services";

const names = allTreatments().map(({ treatment }) => treatment.name);

export function ServiceMarquee() {
  const row = [...names, ...names];
  return (
    <section
      aria-label="Treatments offered at Dakota Family Smiles"
      className="relative overflow-hidden border-y border-ink/10 bg-paper py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent md:w-32" />
      <div className="flex w-max animate-marquee items-center gap-6 hover:[animation-play-state:paused]">
        {row.map((name, index) => (
          <span key={`${name}-${index}`} className="flex items-center gap-6">
            <span className="whitespace-nowrap font-display text-[0.95rem] tracking-[-0.02em] text-ink/65 md:text-base">
              {name}
            </span>
            <ToothSunMark className="size-3.5 shrink-0 text-clay" />
          </span>
        ))}
      </div>
    </section>
  );
}
