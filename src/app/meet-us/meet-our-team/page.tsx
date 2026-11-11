import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone, Quote } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { teamValues } from "@/lib/doctors";
import { practice, reviews } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Meet Our Team | Bismarck, ND",
  description:
    "The team at Dakota Family Smiles in Bismarck, North Dakota: a coordinated group focused on personalized, comfortable dental care for the whole family.",
  path: "/meet-us/meet-our-team",
});

export default function TeamPage() {
  const review = reviews[1];
  return (
    <>
      <PageHero
        eyebrow="Meet our team"
        title={
          <>
            The people who
            <br />
            make the visit <span className="italic-accent">easy.</span>
          </>
        }
        description="A dental visit is a team effort. From the first greeting to the follow-up, the people around you shape how the appointment feels."
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Meet Us", href: "/meet-us" },
              { label: "Meet Our Team" },
            ]}
          />
        }
      >
        <Button asChild size="lg">
          <Link href="/contact">
            Request an appointment <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outlineLight">
          <a href={practice.phoneHref}>
            <Phone className="size-4" /> {practice.phone}
          </a>
        </Button>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">What to expect</p>
            <h2 className="display-section mt-5">
              Care is a
              <br />
              <span className="italic-accent">team sport.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-ink/65">
              The dentists are only part of the visit. Hygienists and the care team
              handle the details that make an appointment feel calm and unhurried.
            </p>
            <p className="mt-6 font-hand text-2xl text-clay">
              You are in good hands. →
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid gap-3 sm:grid-cols-2">
              {teamValues.map((value, index) => (
                <div
                  key={value.title}
                  className="rounded-2xl border border-sand bg-paper p-6"
                >
                  <p className="font-display text-sm text-clay">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-xl tracking-[-0.025em] text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/65">{value.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-pine py-20 text-cream md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-40" aria-hidden="true" />
        <div className="container-page relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow eyebrow-light">From a patient</p>
            <h2 className="display-section mt-5 text-cream">
              “Best Hygienist
              <br />
              experience I have <span className="italic-accent">had!</span>”
            </h2>
            <p className="mt-4 text-[0.65rem] uppercase tracking-[0.18em] text-cream/65">
              {review.name} · Patient review
            </p>
            <Button asChild variant="outlineLight" className="mt-6">
              <Link href="/patient-resources/reviews">
                Read all reviews <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-cream/12 bg-cream/[0.04] p-7 backdrop-blur-sm md:p-9">
              <Quote className="size-8 text-gold/60" />
              <blockquote className="mt-5 font-display text-xl leading-[1.4] tracking-[-0.02em] text-cream/85 md:text-2xl">
                “{review.quote}”
              </blockquote>
              <p className="mt-6 text-[0.62rem] uppercase tracking-[0.18em] text-cream/65">
                {review.name}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page grid gap-5 md:grid-cols-2">
          <Reveal>
            <Link
              href="/meet-us/meet-our-dentists"
              className="group card-lift flex h-full min-h-[13rem] flex-col justify-between rounded-2xl border border-sand bg-paper p-7"
            >
              <div>
                <p className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-clay">
                  The dentists
                </p>
                <h2 className="mt-3 font-display text-2xl tracking-[-0.03em] text-ink">
                  Meet our dentists
                </h2>
                <p className="mt-2 text-sm text-ink/65">
                  Dr. Brock Oukrop, Dr. Alison Just and Dr. Jordan Brummond.
                </p>
              </div>
              <span className="mt-6 flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                View profiles <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/office-tour"
              className="group card-lift flex h-full min-h-[13rem] flex-col justify-between rounded-2xl border border-sand bg-sage/20 p-7"
            >
              <div>
                <p className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-pine/60">
                  The space
                </p>
                <h2 className="mt-3 font-display text-2xl tracking-[-0.03em] text-ink">
                  Office tour
                </h2>
                <p className="mt-2 text-sm text-ink/65">
                  Arrival, treatment room, imaging and the conversation.
                </p>
              </div>
              <span className="mt-6 flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                Take the tour <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
