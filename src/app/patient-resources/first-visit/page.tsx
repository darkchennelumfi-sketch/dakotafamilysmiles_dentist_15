import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { HoursPanel } from "@/components/hours-panel";
import { MapPlate } from "@/components/map-plate";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { firstVisitSteps } from "@/lib/doctors";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Your First Visit | Bismarck, ND",
  description:
    "What to expect at your first visit to Dakota Family Smiles in Bismarck, North Dakota — from booking and arrival to your exam and next steps.",
  path: "/patient-resources/first-visit",
});

const bring = [
  "A photo ID",
  "Your insurance card, if you have one",
  "A list of medications you take",
  "Any questions you want to ask",
  "A note of any areas that have been bothering you",
];

export default function FirstVisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Your first visit"
        title={
          <>
            Your first visit,
            <br />
            step by <span className="italic-accent">step.</span>
          </>
        }
        description="A first appointment should feel straightforward. Here is the shape of it, so you know what is coming before you walk in."
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Patient Resources", href: "/patient-resources" },
              { label: "Your First Visit" },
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
        <div className="container-page grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">The appointment</p>
            <h2 className="display-section mt-5">
              From hello
              <br />
              to <span className="italic-accent">next steps.</span>
            </h2>
            <div className="mt-10">
              {firstVisitSteps.map((step, index) => (
                <div key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                  {index < firstVisitSteps.length - 1 ? (
                    <span className="absolute left-[1.15rem] top-11 h-full w-px bg-sand-deep" aria-hidden="true" />
                  ) : null}
                  <span className="relative grid size-[2.3rem] shrink-0 place-items-center rounded-full border border-sand-deep bg-paper font-display text-xs text-clay">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-xl tracking-[-0.025em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-ink/65">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-4 lg:sticky lg:top-32">
              <div className="rounded-2xl border border-sand bg-paper p-6">
                <span className="grid size-10 place-items-center rounded-full bg-cream text-clay">
                  <BadgeCheck className="size-4" />
                </span>
                <h2 className="mt-5 font-display text-2xl tracking-[-0.03em] text-ink">
                  Helpful to bring
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {bring.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink/65">
                      <span className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-clay" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-sand pt-4 text-[0.68rem] leading-relaxed text-ink/65">
                  These are suggestions, not requirements. If you are unsure, call the
                  team and ask.
                </p>
              </div>

              <div className="rounded-2xl border border-sand bg-paper p-6">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
                  Before you come in
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  You can send your details ahead of time through the patient forms
                  page, or simply call the practice.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline">
                    <Link href="/patient-resources/patient-forms">
                      Patient forms <ArrowUpRight className="size-3.5" />
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="ghost">
                    <a href={practice.phoneHref}>
                      <Phone className="size-3.5" /> Call
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <HoursPanel />
          </Reveal>
          <Reveal delay={0.08}>
            <MapPlate />
            <p className="mt-4 text-xs leading-relaxed text-ink/65">
              {practice.address.full}. Use the directions link for the map, or call the
              team if you would like help finding the office.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
