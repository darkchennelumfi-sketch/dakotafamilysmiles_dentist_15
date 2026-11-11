import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CircleDollarSign, MessageCircle, Phone, Receipt, Shield } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { HoursPanel } from "@/components/hours-panel";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Financial Options | Bismarck, ND",
  description:
    "Talk through dental costs, insurance benefits and payment options with the team at Dakota Family Smiles in Bismarck, North Dakota. Call 701-751-7300.",
  path: "/patient-resources/financial-options",
});

const questions = [
  "What does the recommended treatment involve, and is there a phased option?",
  "How does my insurance benefit apply to this visit?",
  "What would my estimated out-of-pocket cost be?",
  "Are there payment arrangements the practice can discuss with me?",
  "What happens if I need to postpone part of the plan?",
];

export default function FinancialOptionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Financial options"
        title={
          <>
            Clear answers
            <br />
            about <span className="italic-accent">cost.</span>
          </>
        }
        description="Dental care is a decision about time, health and budget. The team would rather talk it through with you than leave you guessing."
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Patient Resources", href: "/patient-resources" },
              { label: "Financial Options" },
            ]}
          />
        }
      >
        <Button asChild size="lg">
          <a href={practice.phoneHref}>
            <Phone className="size-4" /> Ask about options
          </a>
        </Button>
        <Button asChild size="lg" variant="outlineLight">
          <Link href="/contact">
            Request an appointment <ArrowRight className="size-4" />
          </Link>
        </Button>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title={
                <>
                  A conversation,
                  <br />
                  not a <span className="italic-accent">quote sheet.</span>
                </>
              }
              description="Costs depend on your teeth, your coverage and the treatment plan. That is why the practice starts with a conversation rather than a fixed price list."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Receipt,
                title: "Ask for an estimate",
                body: "Before treatment begins, ask what is planned and what it is expected to cost. The team can walk through the estimate with you.",
              },
              {
                icon: Shield,
                title: "Review your benefits",
                body: "Bring your insurance card and ask how your benefit applies. Coverage varies, so the team will help you understand your side of the cost.",
              },
              {
                icon: MessageCircle,
                title: "Discuss timing",
                body: "If the full plan is not possible right now, ask about phasing. The clinical priority can be separated from the financial one.",
              },
            ].map((card, index) => (
              <Reveal key={card.title} delay={index * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-sand bg-paper p-6">
                  <span className="grid size-10 place-items-center rounded-full border border-ink/10 bg-cream text-clay">
                    <card.icon className="size-4" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl tracking-[-0.03em] text-ink">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{card.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-dashed border-sand-deep bg-cream/50 p-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <CircleDollarSign className="mt-0.5 size-5 shrink-0 text-clay" />
                <div>
                  <p className="text-sm font-medium text-ink">
                    No insurance carrier or financing partner is listed here.
                  </p>
                  <p className="mt-1 max-w-[62ch] text-xs leading-relaxed text-ink/65">
                    Plans and arrangements change, and this page should not become a
                    promise. Call the practice at {practice.phone} to discuss what is
                    currently available to you.
                  </p>
                </div>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <a href={practice.phoneHref}>
                  <Phone className="size-4" /> Call the team
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Questions to ask</p>
            <h2 className="display-section mt-5">
              Bring these
              <br />
              to your <span className="italic-accent">visit.</span>
            </h2>
            <ul className="mt-8 space-y-3.5">
              {questions.map((question) => (
                <li key={question} className="flex items-start gap-3 border-b border-sand pb-3.5 text-sm leading-relaxed text-ink/65 last:border-0">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sage/35 text-pine">
                    <Check className="size-3" />
                  </span>
                  {question}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="lg:sticky lg:top-32">
              <HoursPanel />
              <div className="mt-4 rounded-2xl border border-sand bg-paper p-6">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
                  Talk to a person
                </p>
                <a
                  href={practice.phoneHref}
                  className="mt-3 block font-display text-3xl tracking-[-0.04em] text-ink transition hover:text-clay"
                >
                  {practice.phone}
                </a>
                <p className="mt-2 text-xs leading-relaxed text-ink/65">
                  Ask for the team who handles appointments and billing questions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="No pressure"
        title="Ask before you decide."
        description="A good plan starts with clear numbers and a conversation. Call the practice with your questions."
      />
    </>
  );
}
