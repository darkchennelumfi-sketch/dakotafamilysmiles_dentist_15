import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { practice } from "@/lib/site";
import { Reveal } from "@/components/reveal";

export function CtaBand({
  eyebrow = "Your next visit",
  title = "Ready when you are.",
  description = "Call the practice or send an appointment request. The team will help you find a time that works.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink py-20 text-cream md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-1/2 size-[32rem] -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #BF5B36 0%, transparent 68%)" }}
        aria-hidden="true"
      />
      <div className="container-page relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-light justify-center before:hidden">{eyebrow}</p>
            <h2 className="display-section mt-5 text-cream">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-cream/65 md:text-base">
              {description}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" variant="cream">
                <Link href="/contact">
                  Request an appointment <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outlineLight">
                <a href={practice.phoneHref}>
                  <Phone className="size-4" /> {practice.phone}
                </a>
              </Button>
            </div>
            <p className="mt-7 text-[0.65rem] uppercase tracking-[0.2em] text-cream/65">
              {practice.address.full}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
