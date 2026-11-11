import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone, Quote } from "lucide-react";
import { FacebookIcon } from "@/components/brand-icons";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ReviewCarousel } from "@/components/review-carousel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { practice, reviews } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Patient Reviews | Bismarck, ND",
  description:
    "Read patient reviews of Dakota Family Smiles in Bismarck, North Dakota. Real words from patients about cleanings, extractions, urgent visits and care.",
  path: "/patient-resources/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient reviews"
        title={
          <>
            In their
            <br />
            <span className="italic-accent">own words.</span>
          </>
        }
        description="Three reviews shared by patients of Dakota Family Smiles. No aggregate score, no edited highlights — just what they wrote."
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Patient Resources", href: "/patient-resources" },
              { label: "Reviews" },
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

      <section className="grain relative overflow-hidden bg-pine py-16 text-cream md:py-20">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-40" aria-hidden="true" />
        <div className="container-page relative">
          <Reveal>
            <ReviewCarousel className="mx-auto max-w-3xl" />
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="All three"
              title={
                <>
                  Real visits,
                  <br />
                  real <span className="italic-accent">words.</span>
                </>
              }
              description="These are the reviews published on the practice's site. We have kept the wording as written."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {reviews.map((review, index) => (
              <Reveal key={review.name} delay={index * 0.06}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-sand bg-paper p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="size-6 text-clay" />
                      <span className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink/65">
                        Patient review
                      </span>
                    </div>
                    <blockquote className="mt-5 text-sm leading-relaxed text-ink/65">
                      “{review.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-sand pt-4">
                    <span className="grid size-8 place-items-center rounded-full bg-sage/30 font-display text-xs text-pine">
                      {review.name.charAt(0)}
                    </span>
                    <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink/65">
                      {review.name}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-8 text-center text-[0.65rem] leading-relaxed text-ink/65">
              Reviews are shown as published by the practice. No star rating or review
              count is claimed on this site.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-sand bg-cream/50 p-6 md:flex-row md:items-center md:p-8">
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-clay">
                  Share your experience
                </p>
                <h2 className="mt-2 font-display text-2xl tracking-[-0.03em] text-ink">
                  Been to see us? Tell others.
                </h2>
                <p className="mt-1 max-w-[55ch] text-sm text-ink/65">
                  Reviews help other families decide where to start. The practice&apos;s
                  Facebook page is the public place to leave one.
                </p>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <a href={practice.socials.facebook} target="_blank" rel="noreferrer">
                  <FacebookIcon className="size-4" /> Visit Facebook <ArrowUpRight className="size-3.5" />
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
