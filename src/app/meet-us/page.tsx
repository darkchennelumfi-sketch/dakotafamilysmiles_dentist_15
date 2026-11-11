import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Heart, Phone, ScanLine, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ArchPortrait } from "@/components/arch-portrait";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { doctors } from "@/lib/doctors";
import { introduction, practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Meet Us | Dentist in Bismarck, ND",
  description:
    "Meet Dr. Brock Oukrop, Dr. Alison Just, Dr. Jordan Brummond and the team at Dakota Family Smiles in Bismarck, North Dakota.",
  path: "/meet-us",
});

export default function MeetUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet us"
        title={
          <>
            The people
            <br />
            behind the <span className="italic-accent">smiles.</span>
          </>
        }
        description="Three dentists, one team, and a shared approach: personalized care for every member of your family, right here in Bismarck."
        breadcrumbs={<Breadcrumbs light items={[{ label: "Meet Us" }]} />}
        aside={
          <div className="glass-dark grid grid-cols-2 gap-4 rounded-2xl p-6">
            <div>
              <p className="font-display text-4xl tracking-[-0.04em] text-cream">03</p>
              <p className="mt-1 text-[0.55rem] uppercase tracking-[0.18em] text-cream/65">
                Dentists
              </p>
            </div>
            <div>
              <p className="font-display text-4xl tracking-[-0.04em] text-cream">01</p>
              <p className="mt-1 text-[0.55rem] uppercase tracking-[0.18em] text-cream/65">
                Coordinated team
              </p>
            </div>
            <div className="col-span-2 border-t border-cream/10 pt-4">
              <p className="text-xs leading-relaxed text-cream/65">
                Dr. Brock Oukrop · Dr. Alison Just · Dr. Jordan Brummond
              </p>
            </div>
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
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our approach</p>
            <h2 className="display-section mt-5">
              Care that starts
              <br />
              with <span className="italic-accent">listening.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="prose-site">
              <p className="font-display text-[1.4rem] leading-[1.35] tracking-[-0.025em] text-ink/85 md:text-[1.7rem]">
                “{introduction}”
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {[
                  {
                    icon: Heart,
                    title: "Personal, not rushed",
                    body: "The visit is built around your questions and your comfort, not just a checklist.",
                  },
                  {
                    icon: Users,
                    title: "Family care",
                    body: "Children, parents and grandparents can all be seen by the same practice.",
                  },
                  {
                    icon: ScanLine,
                    title: "Clear planning",
                    body: "Digital imaging and plain explanations help you understand what comes next.",
                  },
                  {
                    icon: ArrowRight,
                    title: "One place",
                    body: "Cosmetic, general, restorative and technology-supported care under one roof.",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-sand bg-paper p-4">
                    <item.icon className="size-4 text-clay" />
                    <p className="mt-3 font-display text-base tracking-[-0.02em] text-ink">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink/65">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Your dentists"
              title={
                <>
                  Three dentists,
                  <br />
                  one <span className="italic-accent">team.</span>
                </>
              }
              description="Each dentist sees patients at Dakota Family Smiles in Bismarck. Choose a profile to learn more, or call the practice to book with the first available dentist."
              action={
                <Button asChild variant="outline">
                  <Link href="/meet-us/meet-our-dentists">
                    All profiles <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {doctors.map((doctor, index) => (
              <Reveal key={doctor.slug} delay={index * 0.07}>
                <Link href={`/meet-us/meet-our-dentists/${doctor.slug}`} className="group block">
                  <ArchPortrait
                    initials={doctor.initials}
                    name={doctor.name}
                    role={doctor.role}
                    tone={doctor.tone}
                    className="transition duration-500 group-hover:shadow-[var(--shadow-lift)]"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page grid gap-5 md:grid-cols-2">
          <Reveal>
            <Link
              href="/meet-us/meet-our-team"
              className="group card-lift flex h-full min-h-[15rem] flex-col justify-between rounded-2xl border border-sand bg-paper p-7"
            >
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-clay">
                  The wider team
                </p>
                <h2 className="mt-4 font-display text-3xl tracking-[-0.035em] text-ink">
                  Meet our team
                </h2>
                <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink/65">
                  The hygienists and care team who make the visit feel easy — from
                  your first hello to the follow-up.
                </p>
              </div>
              <span className="mt-8 flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                Get to know the team <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/office-tour"
              className="group card-lift flex h-full min-h-[15rem] flex-col justify-between rounded-2xl border border-sand bg-sage/20 p-7"
            >
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-pine/60">
                  Before you arrive
                </p>
                <h2 className="mt-4 font-display text-3xl tracking-[-0.035em] text-ink">
                  Office tour
                </h2>
                <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink/65">
                  A calmer kind of dental visit. See how arrival, treatment and the
                  conversation fit together.
                </p>
              </div>
              <span className="mt-8 flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink/65 transition group-hover:text-clay">
                Take the tour <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Come say hello"
        title="We would love to meet you."
        description="Call the practice or send an appointment request. New patients and families are welcome."
      />
    </>
  );
}
