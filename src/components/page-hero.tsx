import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
  breadcrumbs,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  breadcrumbs?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("grain relative overflow-hidden bg-pine text-cream", className)}>
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-48 size-[38rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #E0B264 0%, transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-64 -left-48 size-[34rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #A9C3B0 0%, transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/30 to-transparent" aria-hidden="true" />

      <div className="container-page relative pb-16 pt-10 md:pb-24 md:pt-14">
        {breadcrumbs ? <div className="mb-10 md:mb-14">{breadcrumbs}</div> : null}
        <div className={cn("grid gap-12", aside ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-end" : "")}>
          <Reveal>
            {eyebrow ? <p className="eyebrow eyebrow-light mb-6">{eyebrow}</p> : null}
            <h1 className="display-hero text-cream">{title}</h1>
            {description ? (
              <div className="mt-7 max-w-[56ch] text-[0.98rem] leading-relaxed text-cream/65 md:text-[1.05rem]">
                {description}
              </div>
            ) : null}
            {children ? <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div> : null}
          </Reveal>
          {aside ? <Reveal delay={0.12}>{aside}</Reveal> : null}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" aria-hidden="true" />
    </section>
  );
}
