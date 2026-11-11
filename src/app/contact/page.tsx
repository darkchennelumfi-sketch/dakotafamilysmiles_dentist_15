import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/brand-icons";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AppointmentForm } from "@/components/appointment-form";
import { HoursPanel } from "@/components/hours-panel";
import { MapPlate } from "@/components/map-plate";
import { ReviewCarousel } from "@/components/review-carousel";
import { FaqAccordion } from "@/components/faq-accordion";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { practice, introduction } from "@/lib/site";
import { faqGroups } from "@/lib/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact | Dentist in Bismarck, ND",
  description:
    "Schedule your dental appointment in Bismarck, ND. Call our team at 701-751-7300 to learn more about your treatments and plan your visit.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s plan
            <br />
            your <span className="italic-accent">visit.</span>
          </>
        }
        description={introduction}
        breadcrumbs={<Breadcrumbs light items={[{ label: "Contact" }]} />}
      >
        <Button asChild size="lg">
          <a href="#request">
            Request an appointment <ArrowRight className="size-4" />
          </a>
        </Button>
        <Button asChild size="lg" variant="outlineLight">
          <a href={practice.phoneHref}>
            <Phone className="size-4" /> {practice.phone}
          </a>
        </Button>
      </PageHero>

      <section id="request" className="scroll-mt-28 py-20 md:py-28">
        <div className="container-page grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <Reveal>
            <AppointmentForm />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-4">
              <HoursPanel />

              <div className="rounded-2xl border border-sand bg-paper p-6">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
                  Dakota Family Smiles
                </p>
                <div className="mt-4 space-y-3.5 text-sm">
                  <a href={practice.phoneHref} className="flex items-center gap-3 text-lg font-medium text-ink transition hover:text-clay">
                    <span className="grid size-9 place-items-center rounded-full bg-cream text-clay">
                      <Phone className="size-4" />
                    </span>
                    {practice.phone}
                  </a>
                  <a
                    href={`mailto:${practice.email}`}
                    className="flex items-center gap-3 text-ink/65 transition hover:text-clay"
                  >
                    <span className="grid size-9 place-items-center rounded-full bg-cream text-clay">
                      <Mail className="size-4" />
                    </span>
                    {practice.email}
                  </a>
                  <a
                    href={practice.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 text-ink/65 transition hover:text-clay"
                  >
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-cream text-clay">
                      <MapPin className="size-4" />
                    </span>
                    {practice.address.full}
                  </a>
                </div>
                <div className="mt-5 flex items-center gap-2 border-t border-sand pt-4">
                  <a
                    href={practice.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Dakota Family Smiles on Facebook"
                    className="grid size-9 place-items-center rounded-full border border-ink/10 text-ink/65 transition hover:border-clay/40 hover:text-clay"
                  >
                    <FacebookIcon className="size-3.5" />
                  </a>
                  <a
                    href={practice.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Dakota Family Smiles on Instagram"
                    className="grid size-9 place-items-center rounded-full border border-ink/10 text-ink/65 transition hover:border-clay/40 hover:text-clay"
                  >
                    <InstagramIcon className="size-3.5" />
                  </a>
                  <span className="ml-2 text-[0.62rem] uppercase tracking-[0.14em] text-ink/65">
                    Follow along
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-sand-deep bg-cream/50 p-5">
                <p className="text-xs leading-relaxed text-ink/65">
                  <span className="font-medium text-ink/70">In pain or dealing with a dental emergency?</span>{" "}
                  Call the practice rather than using the form. The team can advise you
                  on the fastest next step.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Find us"
              title={
                <>
                  Boulder Ridge Road,
                  <br />
                  <span className="italic-accent">Bismarck.</span>
                </>
              }
              description="Use the directions link for the map. If you are visiting from out of town, call ahead and the team will help you plan around your trip."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <MapPlate />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-sand bg-cream/40 p-6">
                <div>
                  <p className="eyebrow">Getting here</p>
                  <p className="mt-4 font-display text-2xl tracking-[-0.03em] text-ink">
                    {practice.address.street}
                  </p>
                  <p className="mt-1 text-sm text-ink/65">
                    {practice.address.city}, {practice.address.state} {practice.address.zip}
                  </p>
                  <p className="mt-5 text-xs leading-relaxed text-ink/65">
                    Patients travel to the practice from Bismarck, Mandan, Washburn,
                    Beulah, Wilton and the surrounding areas.
                  </p>
                </div>
                <Button asChild variant="outline" className="mt-6 w-fit">
                  <a href={practice.mapsUrl} target="_blank" rel="noreferrer">
                    Open in Google Maps <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-pine py-20 text-cream md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-40" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-40 top-0 size-[30rem] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #E0B264 0%, transparent 68%)" }}
          aria-hidden="true"
        />
        <div className="container-page relative grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <Reveal>
            <p className="eyebrow eyebrow-light">Patient reviews</p>
            <h2 className="display-section mt-5 text-cream">
              In their
              <br />
              <span className="italic-accent">own words.</span>
            </h2>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-cream/65">
              Three reviews shared by patients of Dakota Family Smiles. No aggregate
              score — just what they wrote.
            </p>
            <Button asChild variant="outlineLight" className="mt-7">
              <Link href="/patient-resources/reviews">
                Read the reviews <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.08}>
            <ReviewCarousel />
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Before you call</p>
            <h2 className="display-section mt-5">
              The quick
              <br />
              <span className="italic-accent">answers.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-ink/65">
              Hours, location, new patients and services — the details most people
              want before booking. The full FAQ has more.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/faq">
                Read the full FAQ <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion
              items={[
                faqGroups[1].items[1],
                faqGroups[1].items[0],
                faqGroups[2].items[0],
                faqGroups[0].items[0],
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-pine py-16 text-cream md:py-20">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-40" aria-hidden="true" />
        <div className="container-page relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-hand text-2xl text-gold/80">We would love to meet you.</p>
            <h2 className="display-section mt-3 text-cream">
              Call the team at{" "}
              <a href={practice.phoneHref} className="italic-accent transition hover:text-gold">
                {practice.phone}
              </a>
              .
            </h2>
          </div>
          <Button asChild size="lg" variant="cream">
            <a href={practice.phoneHref}>
              <Phone className="size-4" /> Call now
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
