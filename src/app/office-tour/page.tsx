import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { HoursPanel } from "@/components/hours-panel";
import { MapPlate } from "@/components/map-plate";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { officeSpaces, firstVisitSteps } from "@/lib/doctors";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Office Tour | Bismarck, ND",
  description:
    "A calmer kind of dental visit. See how arrival, treatment, imaging and the conversation fit together at Dakota Family Smiles in Bismarck, North Dakota.",
  path: "/office-tour",
});

const gradients = [
  "from-[#dce7db] via-[#a9c3b0] to-[#6f9180]",
  "from-[#f0e0c6] via-[#e0b264] to-[#bf8a3d]",
  "from-[#efd2c3] via-[#d99a7c] to-[#bf5b36]",
  "from-[#d6e3dc] via-[#8fae9f] to-[#1c4a40]",
];

export default function OfficeTourPage() {
  return (
    <>
      <PageHero
        eyebrow="Office tour"
        title={
          <>
            A calmer kind of
            <br />
            dental <span className="italic-accent">visit.</span>
          </>
        }
        description="No surprises. Here is how a visit tends to unfold, from the moment you arrive to the conversation before you leave."
        breadcrumbs={<Breadcrumbs light items={[{ label: "Office Tour" }]} />}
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
              eyebrow="The visit"
              title={
                <>
                  Four parts of
                  <br />
                  the <span className="italic-accent">appointment.</span>
                </>
              }
              description="The details will vary with your care, but the shape of a visit stays familiar. Here is what each part is for."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {officeSpaces.map((space, index) => (
              <Reveal key={space.index} delay={index * 0.06}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-paper">
                  <div className={`relative flex h-40 items-end bg-gradient-to-b ${gradients[index]} p-5`}>
                    <div className="grain absolute inset-0 opacity-60" />
                    <div className="absolute inset-3 rounded-t-[999px] rounded-b-sm border border-ink/15" aria-hidden="true" />
                    <span className="relative font-display text-[3.6rem] leading-none tracking-[-0.06em] text-cream/90">
                      {space.index}
                    </span>
                    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 160" fill="none" aria-hidden="true">
                      <circle cx="236" cy="48" r="34" stroke="#F7F1E6" strokeOpacity="0.4" />
                      <circle cx="236" cy="48" r="50" stroke="#F7F1E6" strokeOpacity="0.22" strokeDasharray="2 6" />
                      <path d="M20 130c44-18 82-18 126 0" stroke="#F7F1E6" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="1 6" />
                    </svg>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-xl tracking-[-0.025em] text-ink">
                        {space.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-ink/65">{space.body}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Step by step</p>
            <h2 className="display-section mt-5">
              From booking
              <br />
              to <span className="italic-accent">follow-up.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-ink/65">
              A first visit has a simple arc. If anything about the process is unclear,
              ask — the team would rather explain twice than leave you guessing.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/patient-resources/first-visit">
                Your first visit <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              {firstVisitSteps.map((step, index) => (
                <div key={step.title} className="relative flex gap-5 pb-7 last:pb-0">
                  {index < firstVisitSteps.length - 1 ? (
                    <span className="absolute left-[1.05rem] top-10 h-full w-px bg-sand-deep" aria-hidden="true" />
                  ) : null}
                  <span className="relative grid size-[2.1rem] shrink-0 place-items-center rounded-full border border-sand-deep bg-paper font-display text-xs text-clay">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-0.5">
                    <h3 className="font-display text-lg tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-[50ch] text-sm leading-relaxed text-ink/65">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Find us"
              title={
                <>
                  The practice on
                  <br />
                  Boulder Ridge <span className="italic-accent">Road.</span>
                </>
              }
              description="Use the directions link for the map, or call the team if you would like help finding the office."
              action={
                <Button asChild variant="outline">
                  <a href={practice.mapsUrl} target="_blank" rel="noreferrer">
                    Directions <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <HoursPanel />
            </Reveal>
            <Reveal delay={0.08}>
              <MapPlate />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
