import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { faqGroups } from "@/lib/faqs";
import { practice } from "@/lib/site";
import { buildFaqJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FAQ | Dentist in Bismarck, ND",
  description:
    "Answers to common questions about appointments, location, hours, new patients and services at Dakota Family Smiles in Bismarck, North Dakota.",
  path: "/faq",
});

export default function FaqPage() {
  const allFaqs = faqGroups.flatMap((group) => group.items);

  return (
    <>
      <JsonLd data={buildFaqJsonLd(allFaqs)} />
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Good questions,
            <br />
            straight <span className="italic-accent">answers.</span>
          </>
        }
        description="Appointments, location, new patients and services. If your question is not here, the team would rather you call than wonder."
        breadcrumbs={<Breadcrumbs light items={[{ label: "FAQ" }]} />}
      >
        <Button asChild size="lg">
          <a href={practice.phoneHref}>
            <Phone className="size-4" /> {practice.phone}
          </a>
        </Button>
        <Button asChild size="lg" variant="outlineLight">
          <Link href="/contact">
            Request an appointment <ArrowRight className="size-4" />
          </Link>
        </Button>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Contents</p>
              <ul className="mt-5 space-y-2">
                {faqGroups.map((group, index) => (
                  <li key={group.title}>
                    <a
                      href={`#group-${index}`}
                      className="group flex items-center justify-between gap-3 border-b border-sand py-2 text-sm text-ink/65 transition hover:text-clay"
                    >
                      <span>
                        <span className="mr-2 text-[0.55rem] tracking-[0.12em] text-clay">
                          0{index + 1}
                        </span>
                        {group.title}
                      </span>
                      <ArrowRight className="size-3.5 text-ink/20 transition group-hover:translate-x-0.5 group-hover:text-clay" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-dashed border-sand-deep bg-paper/60 p-5">
                <p className="text-sm font-medium text-ink">Still stuck?</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/65">
                  Call the practice during office hours. The team will answer directly.
                </p>
                <a
                  href={practice.phoneHref}
                  className="mt-3 flex items-center gap-2 text-sm font-medium text-clay"
                >
                  <Phone className="size-3.5" /> {practice.phone}
                </a>
                <p className="mt-2 text-[0.65rem] text-ink/65">
                  Mon–Thu 8–5 · Fri 8–1
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-12">
            {faqGroups.map((group, index) => (
              <Reveal key={group.title} id={`group-${index}`} className="scroll-mt-32">
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink/10 pb-3">
                    <h2 className="font-display text-2xl tracking-[-0.03em] text-ink md:text-3xl">
                      {group.title}
                    </h2>
                    <span className="font-display text-sm text-clay">0{index + 1}</span>
                  </div>
                  <FaqAccordion
                    items={group.items}
                    defaultOpen={index === 0 ? "item-0" : undefined}
                    className="border-t-0"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="One more question?"
        title="Ask a person, not a page."
        description="Call the practice and the team will help with the detail you need."
      />
    </>
  );
}
