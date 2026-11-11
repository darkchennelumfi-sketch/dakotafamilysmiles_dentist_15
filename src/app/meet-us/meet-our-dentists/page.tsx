import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArchPortrait } from "@/components/arch-portrait";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { doctors } from "@/lib/doctors";
import { categories } from "@/lib/services";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Meet Our Dentists | Bismarck, ND",
  description:
    "Meet the dentists of Dakota Family Smiles: Dr. Brock Oukrop, Dr. Alison Just and Dr. Jordan Brummond, caring for families in Bismarck, North Dakota.",
  path: "/meet-us/meet-our-dentists",
});

export default function DentistsPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet our dentists"
        title={
          <>
            Three dentists.
            <br />
            One <span className="italic-accent">standard.</span>
          </>
        }
        description="Dr. Brock Oukrop, Dr. Alison Just and Dr. Jordan Brummond all see patients at Dakota Family Smiles. The same practice, the same attention to personalized care."
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Meet Us", href: "/meet-us" },
              { label: "Meet Our Dentists" },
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
        <div className="container-page space-y-16 md:space-y-24">
          {doctors.map((doctor, index) => (
            <Reveal key={doctor.slug}>
              <article className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
                <div className={index % 2 === 1 ? "md:order-2" : undefined}>
                  <Link href={`/meet-us/meet-our-dentists/${doctor.slug}`} className="group block max-w-[19rem]">
                    <ArchPortrait
                      initials={doctor.initials}
                      name={doctor.name}
                      role={doctor.role}
                      tone={doctor.tone}
                      className="transition duration-500 group-hover:shadow-[var(--shadow-lift)]"
                    />
                  </Link>
                </div>
                <div>
                  <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-clay">
                    Dentist · 0{index + 1}
                  </p>
                  <h2 className="display-section mt-4">{doctor.name}</h2>
                  <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-ink/65 md:text-base">
                    {doctor.summary} Care is offered across cosmetic, general and
                    family, restorative, and technology-supported dentistry.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {categories.map((category) => (
                      <span
                        key={category.slug}
                        className="rounded-full border border-sand-deep bg-paper px-3 py-1 text-[0.62rem] text-ink/65"
                      >
                        {category.name}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button asChild variant="outline">
                      <Link href={`/meet-us/meet-our-dentists/${doctor.slug}`}>
                        View profile <ArrowUpRight className="size-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost">
                      <a href={practice.phoneHref}>Book with the practice</a>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-sand-deep bg-cream/50 p-6 md:flex-row md:items-center md:p-8">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-clay">
                  Booking
                </p>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink/65">
                  Call the practice to book with the first available dentist, or tell
                  the team if you have a preference. New patients and families are
                  welcome.
                </p>
              </div>
              <Button asChild variant="pine" className="shrink-0">
                <a href={practice.phoneHref}>
                  <Phone className="size-4" /> {practice.phone}
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
