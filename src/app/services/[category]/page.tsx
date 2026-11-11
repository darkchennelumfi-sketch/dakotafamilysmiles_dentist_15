import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { categories, getCategory } from "@/lib/services";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return buildMetadata({
    title: `${category.name} in Bismarck, ND`,
    description: `${category.description} Explore ${category.name.toLowerCase()} at Dakota Family Smiles in Bismarck, North Dakota.`,
    path: `/services/${category.slug}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const faqs = [
    {
      q: `How do I know which ${category.name.toLowerCase()} treatment I need?`,
      a: "Start with a conversation and an examination. The team will explain what they see and which options are appropriate for your teeth, rather than starting from a fixed package.",
    },
    {
      q: "Can this care be combined with other treatments?",
      a: "Often, yes. Dakota Family Smiles offers cosmetic, general and family, restorative, and technology-supported care in one practice, so treatments can be planned together where that makes sense.",
    },
  ];

  const others = categories.filter((item) => item.slug !== category.slug);

  return (
    <>
      <PageHero
        eyebrow={`${category.index} / Services`}
        title={
          <>
            {category.name.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="italic-accent">
              {category.name.split(" ").slice(-1)}
            </span>
          </>
        }
        description={category.description}
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Services", href: "/services" },
              { label: category.name },
            ]}
          />
        }
        aside={
          <div className="glass-dark rounded-2xl p-6">
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-gold">
              In this area of care
            </p>
            <ul className="mt-4 space-y-2">
              {category.treatments.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    href={`/services/${category.slug}/${treatment.slug}`}
                    className="group flex items-center justify-between gap-3 border-b border-cream/10 py-1.5 text-sm text-cream/65 transition hover:text-cream"
                  >
                    {treatment.name}
                    <ArrowUpRight className="size-3 text-cream/20 transition group-hover:text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.6rem] uppercase tracking-[0.16em] text-cream/65">
              {category.treatments.length} treatments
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
              eyebrow="Treatments"
              title={
                <>
                  {category.tagline.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="italic-accent">{category.tagline.split(" ").slice(-1)}</span>
                </>
              }
              description={`Explore the ${category.name.toLowerCase()} treatments offered at Dakota Family Smiles. Each page explains what the treatment is, what a visit looks like, and what to expect.`}
            />
          </Reveal>

          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {category.treatments.map((treatment, index) => (
              <Reveal key={treatment.slug} delay={Math.min(index * 0.04, 0.24)}>
                <Link
                  href={`/services/${category.slug}/${treatment.slug}`}
                  className="group card-lift flex h-full flex-col justify-between rounded-2xl border border-sand bg-paper p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-sm text-clay">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grid size-8 place-items-center rounded-full border border-ink/10 text-ink/65 transition group-hover:border-clay group-hover:bg-clay group-hover:text-cream">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-2xl tracking-[-0.03em] text-ink">
                      {treatment.name}
                    </h3>
                    <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-ink/65">
                      {treatment.short}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-sand pt-4 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                    What to expect
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="eyebrow">Good to know</p>
            <h2 className="display-section mt-5">
              A plan, not a
              <br />
              <span className="italic-accent">production line.</span>
            </h2>
            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-ink/65">
              Every treatment starts with an examination and a conversation. If
              something is not right for your teeth, the team will say so and explain
              the alternatives.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/patient-resources/first-visit">
                What to expect at your first visit <ArrowRight className="size-4" />
              </Link>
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
              eyebrow="Keep exploring"
              title={
                <>
                  Other areas of <span className="italic-accent">care.</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {others.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <Link
                  href={`/services/${item.slug}`}
                  className="group card-lift flex h-full flex-col justify-between rounded-2xl border border-sand bg-paper p-6"
                >
                  <div>
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-clay">
                      {item.index}
                    </p>
                    <h3 className="mt-3 font-display text-xl tracking-[-0.025em] text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink/65">
                      {item.tagline}
                    </p>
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
