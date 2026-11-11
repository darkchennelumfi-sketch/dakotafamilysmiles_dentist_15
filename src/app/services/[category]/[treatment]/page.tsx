import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { categories, getTreatment, getTreatmentFaqs } from "@/lib/services";
import { practice } from "@/lib/site";
import { buildFaqJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return categories.flatMap((category) =>
    category.treatments.map((treatment) => ({
      category: category.slug,
      treatment: treatment.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; treatment: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, treatment: treatmentSlug } = await params;
  const result = getTreatment(categorySlug, treatmentSlug);
  if (!result) return {};
  const { category, treatment } = result;
  return buildMetadata({
    title: `${treatment.name} in Bismarck, ND`,
    description: `${treatment.short} ${treatment.name} is offered at Dakota Family Smiles in Bismarck, North Dakota, as part of ${category.name.toLowerCase()}.`,
    path: `/services/${category.slug}/${treatment.slug}`,
  });
}

export default async function TreatmentPage({
  params,
}: {
  params: Promise<{ category: string; treatment: string }>;
}) {
  const { category: categorySlug, treatment: treatmentSlug } = await params;
  const result = getTreatment(categorySlug, treatmentSlug);
  if (!result) notFound();
  const { category, treatment } = result;

  const related = category.treatments
    .filter((item) => item.slug !== treatment.slug)
    .slice(0, 3);
  const faqs = getTreatmentFaqs(category, treatment);

  return (
    <>
      <JsonLd data={buildFaqJsonLd(faqs)} />
      <PageHero
        eyebrow={`${category.name} / ${category.index}`}
        title={<>{treatment.name}</>}
        description={treatment.short}
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Services", href: "/services" },
              { label: category.name, href: `/services/${category.slug}` },
              { label: treatment.name },
            ]}
          />
        }
        aside={
          <div className="glass-dark rounded-2xl p-6">
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Plan your visit
            </p>
            <p className="mt-3 font-display text-xl leading-snug tracking-[-0.02em] text-cream">
              Questions about {treatment.name.toLowerCase()}?
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <a href={practice.phoneHref} className="flex items-center gap-2.5 text-cream/80 transition hover:text-cream">
                <Phone className="size-3.5 text-gold" /> {practice.phone}
              </a>
              <a
                href={practice.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 text-cream/65 transition hover:text-cream"
              >
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold" />
                {practice.address.full}
              </a>
              <p className="flex items-center gap-2.5 text-cream/65">
                <Clock className="size-3.5 text-gold" /> Mon–Thu 8–5 · Fri 8–1
              </p>
            </div>
            <Button asChild variant="cream" className="mt-5 w-full">
              <Link href="/contact">Request an appointment</Link>
            </Button>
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
        <div className="container-page grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">The treatment</p>
              <h2 className="display-section mt-5">
                What it is,
                <br />
                and what it <span className="italic-accent">does.</span>
              </h2>
              <div className="prose-site mt-7">
                <p className="text-[1.02rem] leading-relaxed">{treatment.intro}</p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-10">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/65">
                  What it helps with
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {treatment.helps.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-sand-deep bg-paper px-3.5 py-1.5 text-xs text-ink/65"
                    >
                      <span className="size-1 rounded-full bg-clay" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-12 rounded-2xl border border-sand bg-paper p-6 md:p-7">
                <p className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
                  <Sparkles className="size-3.5" /> Why patients choose it
                </p>
                <ul className="mt-5 space-y-3.5">
                  {treatment.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed text-ink/65">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sage/35 text-pine">
                        <Check className="size-3" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">What to expect</p>
              <div className="mt-6 space-y-0">
                {treatment.steps.map((step, index) => (
                  <div key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                    {index < treatment.steps.length - 1 ? (
                      <span className="absolute left-[1.05rem] top-10 h-full w-px bg-sand-deep" aria-hidden="true" />
                    ) : null}
                    <span className="relative grid size-[2.1rem] shrink-0 place-items-center rounded-full border border-sand-deep bg-paper font-display text-xs text-clay">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="font-display text-lg tracking-[-0.02em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-dashed border-sand-deep bg-cream/50 p-5">
                <p className="text-xs leading-relaxed text-ink/65">
                  <span className="font-medium text-ink/70">A note on planning:</span>{" "}
                  this page explains the treatment in general terms. Your dentist will
                  confirm whether it is appropriate for your tooth after an examination.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="display-section mt-5">
              Before you
              <br />
              <span className="italic-accent">decide.</span>
            </h2>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-ink/65">
              These are the questions patients ask most often about{" "}
              {treatment.name.toLowerCase()}. If yours is not here, call the team.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <a href={practice.phoneHref}>
                <Phone className="size-4" /> Ask the team
              </a>
            </Button>
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={`More ${category.name.toLowerCase()}`}
              title={
                <>
                  Related <span className="italic-accent">care.</span>
                </>
              }
              action={
                <Button asChild variant="outline">
                  <Link href={`/services/${category.slug}`}>
                    All {category.name.toLowerCase()} <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.05}>
                <Link
                  href={`/services/${category.slug}/${item.slug}`}
                  className="group card-lift flex h-full flex-col justify-between rounded-2xl border border-sand bg-paper p-6"
                >
                  <div>
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-clay">
                      {category.index} / {category.name}
                    </p>
                    <h3 className="mt-3 font-display text-xl tracking-[-0.025em] text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink/65">{item.short}</p>
                  </div>
                  <span className="mt-6 flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                    Explore <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
