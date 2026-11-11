import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ServiceDirectory } from "@/components/service-directory";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { categories, totalTreatments } from "@/lib/services";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Dental Services in Bismarck, ND",
  description:
    "Cosmetic dentistry, dental technology, general and family dentistry, and restorative dentistry in Bismarck, North Dakota. Explore every treatment offered by Dakota Family Smiles.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Every smile,
            <br />
            <span className="italic-accent">considered.</span>
          </>
        }
        description="Cosmetic, general and family, restorative, and technology-supported care — all under one roof in Bismarck. Start with a category or search the full treatment list."
        breadcrumbs={<Breadcrumbs light items={[{ label: "Services" }]} />}
        aside={
          <div className="glass-dark rounded-2xl p-6">
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-gold">
              The full range
            </p>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="group flex items-center justify-between gap-3 border-b border-cream/10 pb-2.5 text-sm text-cream/65 transition hover:text-cream"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-[0.55rem] tracking-[0.1em] text-gold/70">
                        {category.index}
                      </span>
                      {category.name}
                    </span>
                    <ArrowUpRight className="size-3.5 text-cream/65 transition group-hover:text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.65rem] uppercase tracking-[0.16em] text-cream/65">
              {totalTreatments} treatments · 4 areas of care
            </p>
          </div>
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
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Treatment directory"
              title={
                <>
                  Find the care you are
                  <br />
                  looking <span className="italic-accent">for.</span>
                </>
              }
              description="Search by name or narrow the list by category. Every treatment below is offered by the practice."
            />
          </Reveal>
          <div className="mt-10">
            <ServiceDirectory />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Four areas of care"
              title={
                <>
                  A practice built around
                  <br />
                  the <span className="italic-accent">whole smile.</span>
                </>
              }
              description="Each area has its own focus, but they work together. Your dentist can move between them without sending you somewhere else."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={index * 0.05}>
                <Link
                  href={`/services/${category.slug}`}
                  className="group card-lift flex h-full flex-col justify-between rounded-2xl border border-sand bg-cream/40 p-6 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-clay">
                        {category.index} / {category.tagline}
                      </p>
                      <h3 className="mt-3 font-display text-2xl tracking-[-0.03em] text-ink">
                        {category.name}
                      </h3>
                      <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-ink/65">
                        {category.description}
                      </p>
                    </div>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/10 text-ink/65 transition group-hover:border-clay group-hover:bg-clay group-hover:text-cream">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-sand pt-4">
                    {category.treatments.slice(0, 4).map((treatment) => (
                      <span
                        key={treatment.slug}
                        className="rounded-full border border-ink/8 px-2.5 py-1 text-[0.6rem] text-ink/65"
                      >
                        {treatment.name}
                      </span>
                    ))}
                    {category.treatments.length > 4 ? (
                      <span className="rounded-full px-2.5 py-1 text-[0.6rem] text-clay">
                        +{category.treatments.length - 4} more
                      </span>
                    ) : null}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure where to start?"
        title="Tell us what you're noticing."
        description="Call the practice and describe what is going on. The team will point you to the right treatment or simply book a check-up."
      />
    </>
  );
}
