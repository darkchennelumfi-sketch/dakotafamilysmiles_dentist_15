import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Heart,
  MapPin,
  Phone,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PrairieScene } from "@/components/prairie-scene";
import { ServiceMarquee } from "@/components/service-marquee";
import { CountUp } from "@/components/count-up";
import { ReviewCarousel } from "@/components/review-carousel";
import { HoursPanel } from "@/components/hours-panel";
import { MapPlate } from "@/components/map-plate";
import { FaqAccordion } from "@/components/faq-accordion";
import { ArchPortrait } from "@/components/arch-portrait";
import { CtaBand } from "@/components/cta-band";
import { categories, totalTreatments } from "@/lib/services";
import { doctors } from "@/lib/doctors";
import { homeFaqs } from "@/lib/faqs";
import { introduction, practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Dentist in Bismarck, ND",
  description:
    "High-quality, personalized dental care in Bismarck, North Dakota, for every member of your family. Cosmetic, general, restorative dentistry and dental technology.",
  path: "/",
});

const iconMap = {
  sparkles: Sparkles,
  scan: ScanLine,
  heart: Heart,
  shield: ShieldCheck,
} as const;

const categoryCopy: Record<string, string> = {
  "cosmetic-dentistry":
    "Colour, shape and proportion — refined without losing what makes your smile yours.",
  "dental-technology":
    "Digital imaging and in-practice tools for a more informed, calmer visit.",
  "general-family-dentistry":
    "Routine care for every age, from a child's first visit to regular cleanings.",
  "restorative-dentistry":
    "Rebuild comfort, function and confidence when a tooth needs more than a filling.",
};

export default function HomePage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-pine text-cream">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-50" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-56 -top-40 size-[46rem] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #E0B264 0%, transparent 66%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-72 -left-52 size-[40rem] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #A9C3B0 0%, transparent 68%)" }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 xl:block" aria-hidden="true">
          <p className="rotate-180 text-[0.55rem] font-semibold uppercase tracking-[0.4em] text-cream/65 [writing-mode:vertical-rl]">
            Family dentistry · Bismarck, North Dakota
          </p>
        </div>

        <div className="container-page relative grid items-center gap-16 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 lg:pb-28">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow-light">Bismarck, North Dakota</p>
              <h1 className="display-hero mt-6 text-cream">
                Dentistry that
                <br />
                feels like <span className="italic-accent">home.</span>
              </h1>
              <p className="mt-7 max-w-[46ch] text-[0.98rem] leading-relaxed text-cream/65 md:text-[1.08rem]">
                {introduction}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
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
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-cream/10 pt-6">
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-cream/65">
                  Your dentists
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {practice.dentists.map((dentist) => (
                    <span key={dentist} className="flex items-center gap-2 text-[0.75rem] text-cream/65">
                      <span className="size-1 rounded-full bg-gold" />
                      {dentist}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative">
            <PrairieScene />
          </Reveal>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" aria-hidden="true" />
      </section>

      <ServiceMarquee />

      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sand-deep to-transparent" aria-hidden="true" />
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title={
                <>
                  Care for every <span className="italic-accent">chapter.</span>
                </>
              }
              description="Four areas of care, one practice. Whether you are due for a cleaning, curious about a cosmetic change, or need a tooth rebuilt, the team can meet you where you are."
              action={
                <Button asChild variant="outline">
                  <Link href="/services">
                    Explore all services <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            {categories.map((category, index) => {
              const Icon = iconMap[category.icon];
              const span =
                index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";
              return (
                <Reveal key={category.slug} delay={index * 0.06} className={span}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="group card-lift relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden rounded-2xl border border-sand bg-paper p-6 md:p-8"
                  >
                    <div
                      className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          category.tone === "clay"
                            ? "radial-gradient(circle, rgba(191,91,54,.2), transparent 65%)"
                            : category.tone === "sage"
                              ? "radial-gradient(circle, rgba(169,195,176,.35), transparent 65%)"
                              : category.tone === "gold"
                                ? "radial-gradient(circle, rgba(224,178,100,.28), transparent 65%)"
                                : "radial-gradient(circle, rgba(18,58,50,.18), transparent 65%)",
                      }}
                      aria-hidden="true"
                    />
                    <div className="relative flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-full border border-ink/10 bg-cream text-clay">
                          <Icon className="size-4" />
                        </span>
                        <span className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
                          {category.index} / Care
                        </span>
                      </div>
                      <span className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink/65">
                        {category.treatments.length} treatments
                      </span>
                    </div>

                    <div className="relative mt-10">
                      <h3 className="display-card text-ink">{category.name}</h3>
                      <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink/65">
                        {categoryCopy[category.slug]}
                      </p>
                    </div>

                    <div className="relative mt-7 flex items-center justify-between border-t border-sand pt-4">
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                        Explore this care
                      </span>
                      <span className="grid size-8 place-items-center rounded-full border border-ink/10 text-ink/65 transition group-hover:border-clay group-hover:bg-clay group-hover:text-cream">
                        <ArrowRight className="size-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-ink py-20 text-cream md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-40" aria-hidden="true" />
        <div className="container-page relative grid gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow eyebrow-light">Why families choose us</p>
              <h2 className="display-section mt-5 text-cream">
                One practice.
                <br />
                Every chapter of
                <br />
                your <span className="italic-accent">smile.</span>
              </h2>
              <p className="mt-6 max-w-[42ch] text-sm leading-relaxed text-cream/65 md:text-base">
                From a child&apos;s first cleaning to a smile refreshed later in life,
                our dentists and team care for the whole family under one roof. You
                will find us on Boulder Ridge Road, welcoming patients from Bismarck
                and the surrounding communities.
              </p>
              <p className="mt-8 font-hand text-2xl text-gold/80">
                A familiar team, close to home. →
              </p>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                value: 3,
                suffix: "",
                label: "Dentists",
                copy: "Dr. Brock Oukrop, Dr. Alison Just and Dr. Jordan Brummond.",
              },
              {
                value: 4,
                suffix: "",
                label: "Areas of care",
                copy: "Cosmetic, technology, general & family, restorative.",
              },
              {
                value: totalTreatments,
                suffix: "",
                label: "Treatments",
                copy: "A full range of care, from cleanings to implants.",
              },
              {
                value: 5,
                suffix: "",
                label: "Communities",
                copy: "Bismarck, Mandan, Washburn, Beulah and Wilton.",
              },
            ].map((stat, index) => (
              <Reveal key={stat.label} delay={0.05 * index}>
                <div className="group h-full rounded-2xl border border-cream/10 bg-cream/[0.035] p-6 transition hover:border-cream/25 hover:bg-cream/[0.055] md:p-7">
                  <p className="font-display text-[3.4rem] leading-none tracking-[-0.05em] text-cream md:text-[4rem]">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-gold/80">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-cream/65">{stat.copy}</p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.2} className="sm:col-span-2">
              <div className="flex flex-col gap-4 rounded-2xl border border-gold/20 bg-gold/[0.06] p-6 md:flex-row md:items-center md:justify-between md:p-7">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm text-cream/80">{practice.address.full}</p>
                    <p className="mt-1 text-xs text-cream/65">
                      Convenient Bismarck location · Friday hours until 1:00 p.m.
                    </p>
                  </div>
                </div>
                <Button asChild variant="outlineLight" size="sm">
                  <a href={practice.mapsUrl} target="_blank" rel="noreferrer">
                    Get directions <ArrowUpRight className="size-3.5" />
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Your dentists"
              title={
                <>
                  The people behind the <span className="italic-accent">smiles.</span>
                </>
              }
              description="Three dentists, one coordinated team. Meet the people who will look after your care at Dakota Family Smiles."
              action={
                <Button asChild variant="outline">
                  <Link href="/meet-us/meet-our-dentists">
                    Meet our dentists <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {doctors.map((doctor, index) => (
              <Reveal key={doctor.slug} delay={index * 0.08}>
                <Link
                  href={`/meet-us/meet-our-dentists/${doctor.slug}`}
                  className="group block"
                >
                  <ArchPortrait
                    initials={doctor.initials}
                    name={doctor.name}
                    role={doctor.role}
                    tone={doctor.tone}
                    className="transition duration-500 group-hover:shadow-[var(--shadow-lift)]"
                  />
                  <div className="mt-4 flex items-center justify-between border-b border-ink/10 pb-3">
                    <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                      View profile
                    </span>
                    <ArrowUpRight className="size-4 text-ink/65 transition group-hover:text-clay" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-pine py-20 text-cream md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-40" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-40 top-0 size-[30rem] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #BF5B36 0%, transparent 68%)" }}
          aria-hidden="true"
        />
        <div className="container-page relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal>
            <p className="eyebrow eyebrow-light">Patient reviews</p>
            <h2 className="display-section mt-5 text-cream">
              In their
              <br />
              <span className="italic-accent">own words.</span>
            </h2>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-cream/65">
              Real reviews from patients of Dakota Family Smiles. Read all three, or
              hear from the team in person.
            </p>
            <Button asChild variant="outlineLight" className="mt-7">
              <Link href="/patient-resources/reviews">
                Read the reviews <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <ReviewCarousel />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Find us"
              title={
                <>
                  On Boulder Ridge Road,
                  <br />
                  close to <span className="italic-accent">home.</span>
                </>
              }
              description="Easy to reach from Bismarck and the surrounding communities. Call ahead on holidays, and use the directions link for the map."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal className="flex flex-col gap-5">
              <HoursPanel />
              <div className="rounded-2xl border border-sand bg-paper p-6">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
                  Contact
                </p>
                <div className="mt-4 space-y-3.5">
                  <a href={practice.phoneHref} className="flex items-center gap-3 text-lg font-medium text-ink transition hover:text-clay">
                    <span className="grid size-9 place-items-center rounded-full bg-cream text-clay">
                      <Phone className="size-4" />
                    </span>
                    {practice.phone}
                  </a>
                  <a
                    href={practice.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 text-sm text-ink/65 transition hover:text-clay"
                  >
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-cream text-clay">
                      <MapPin className="size-4" />
                    </span>
                    {practice.address.full}
                  </a>
                  <p className="flex items-center gap-3 text-sm text-ink/65">
                    <span className="grid size-9 place-items-center rounded-full bg-cream text-clay">
                      <CalendarDays className="size-4" />
                    </span>
                    New patients welcome · Call to book
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <MapPlate />
              <div className="mt-5 rounded-2xl border border-dashed border-sand-deep bg-paper/50 p-5">
                <p className="text-xs leading-relaxed text-ink/65">
                  <span className="font-medium text-ink/70">Coming from out of town?</span>{" "}
                  The practice welcomes patients from Mandan, Washburn, Beulah, Wilton
                  and the surrounding areas. Call the team if you would like help
                  finding a time that fits your trip.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Good questions</p>
            <h2 className="display-section mt-5">
              A few things
              <br />
              people <span className="italic-accent">ask.</span>
            </h2>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-ink/65">
              Still wondering about something? The full FAQ covers appointments,
              location, new patients and services.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/faq">
                Read the FAQ <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion items={homeFaqs} defaultOpen="item-0" />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
