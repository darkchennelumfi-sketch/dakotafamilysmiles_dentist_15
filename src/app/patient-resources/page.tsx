import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Footprints,
  HelpCircle,
  Images,
  MessageSquareQuote,
  Phone,
  Wallet,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { HoursPanel } from "@/components/hours-panel";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { patientResourceLinks, practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Patient Resources | Bismarck, ND",
  description:
    "Financial options, patient forms, reviews, smile gallery, first visit information and FAQ for patients of Dakota Family Smiles in Bismarck, North Dakota.",
  path: "/patient-resources",
});

const icons = [Wallet, FileText, MessageSquareQuote, Images, Footprints, HelpCircle];

export default function PatientResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient resources"
        title={
          <>
            Everything before
            <br />
            your visit, in <span className="italic-accent">one place.</span>
          </>
        }
        description="Costs, forms, reviews, the gallery, your first visit and the questions people ask most. Start wherever you are."
        breadcrumbs={<Breadcrumbs light items={[{ label: "Patient Resources" }]} />}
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
              eyebrow="Start here"
              title={
                <>
                  Practical, clear,
                  <br />
                  and <span className="italic-accent">human.</span>
                </>
              }
              description="No dead ends. Each resource is written to answer the question you came with and point you to the next step."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {patientResourceLinks.map((link, index) => {
              const Icon = icons[index] ?? HelpCircle;
              return (
                <Reveal key={link.href} delay={index * 0.04}>
                  <Link
                    href={link.href}
                    className="group card-lift flex h-full min-h-[13.5rem] flex-col justify-between rounded-2xl border border-sand bg-paper p-6 md:p-7"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="grid size-10 place-items-center rounded-full border border-ink/10 bg-cream text-clay">
                          <Icon className="size-4" />
                        </span>
                        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink/65">
                          0{index + 1}
                        </span>
                      </div>
                      <h2 className="mt-6 font-display text-2xl tracking-[-0.03em] text-ink">
                        {link.label}
                      </h2>
                      <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-ink/65">
                        {link.description}
                      </p>
                    </div>
                    <span className="mt-6 flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                      Open <ArrowUpRight className="size-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">Still not sure?</p>
            <h2 className="display-section mt-4">
              Call the team.
              <br />
              They will <span className="italic-accent">help.</span>
            </h2>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-ink/65">
              If the answer is not on this site, the practice can help by phone. No
              phone tree, no scripts — just the team.
            </p>
            <Button asChild className="mt-6">
              <a href={practice.phoneHref}>
                <Phone className="size-4" /> {practice.phone}
              </a>
            </Button>
          </Reveal>
          <Reveal delay={0.08}>
            <HoursPanel />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
