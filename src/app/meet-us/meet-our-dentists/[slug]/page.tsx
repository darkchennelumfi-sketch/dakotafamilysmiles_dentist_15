import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArchPortrait } from "@/components/arch-portrait";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { doctors, getDoctor } from "@/lib/doctors";
import { categories } from "@/lib/services";
import { introduction, practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return {};
  return buildMetadata({
    title: `${doctor.name} | Dentist in Bismarck, ND`,
    description: `${doctor.name} is one of the dentists at Dakota Family Smiles in Bismarck, North Dakota, offering personalized dental care for every member of the family.`,
    path: `/meet-us/meet-our-dentists/${doctor.slug}`,
  });
}

export default async function DoctorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  const others = doctors.filter((item) => item.slug !== doctor.slug);

  return (
    <>
      <PageHero
        eyebrow="Dentist"
        title={<>{doctor.name}</>}
        description={doctor.summary}
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Meet Us", href: "/meet-us" },
              { label: "Meet Our Dentists", href: "/meet-us/meet-our-dentists" },
              { label: doctor.name },
            ]}
          />
        }
        aside={
          <div className="mx-auto w-full max-w-[18rem]">
            <ArchPortrait
              initials={doctor.initials}
              name={doctor.name}
              role={doctor.role}
              tone={doctor.tone}
            />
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
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">At the practice</p>
            <h2 className="display-section mt-5">
              Personalized care,
              <br />
              for every <span className="italic-accent">family.</span>
            </h2>
            <div className="prose-site mt-7">
              <p className="text-[1.02rem] leading-relaxed">{introduction}</p>
              <p>
                {doctor.name} is one of the three dentists welcoming patients at
                Dakota Family Smiles. If you would like to book with {doctor.name.split(" ")[1]},
                call the practice and the team will help you find a time.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="pine">
                <a href={practice.phoneHref}>
                  <Phone className="size-4" /> Call the practice
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/meet-us/meet-our-dentists">
                  Meet the other dentists <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-sand bg-paper p-6 md:p-7">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
                Care across the practice
              </p>
              <div className="mt-5 space-y-3">
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/services/${category.slug}`}
                    className="group flex items-center justify-between gap-3 border-b border-sand pb-3 text-sm text-ink/65 transition last:border-0 last:pb-0 hover:text-clay"
                  >
                    <span>
                      <span className="mr-2 text-[0.58rem] tracking-[0.12em] text-clay">
                        {category.index}
                      </span>
                      {category.name}
                    </span>
                    <ArrowUpRight className="size-3.5 text-ink/65 transition group-hover:text-clay" />
                  </Link>
                ))}
              </div>
              <div className="mt-5 rounded-xl bg-cream/60 p-4">
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink/65">
                  Practice location
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink/65">
                  {practice.address.full}
                </p>
                <p className="mt-1 text-xs text-ink/65">
                  Mon–Thu 8:00 a.m. – 5:00 p.m. · Fri 8:00 a.m. – 1:00 p.m.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">The other dentists</p>
                <h2 className="display-section mt-5">
                  More of the <span className="italic-accent">team.</span>
                </h2>
              </div>
              <Button asChild variant="outline">
                <Link href="/meet-us/meet-our-dentists">
                  All profiles <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {others.map((other, index) => (
              <Reveal key={other.slug} delay={index * 0.07}>
                <Link href={`/meet-us/meet-our-dentists/${other.slug}`} className="group block">
                  <ArchPortrait
                    initials={other.initials}
                    name={other.name}
                    role={other.role}
                    tone={other.tone}
                    className="transition duration-500 group-hover:shadow-[var(--shadow-lift)]"
                  />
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
