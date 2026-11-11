import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { practice } from "@/lib/site";

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: eyebrow },
        ])}
      />
      <section className="border-b border-sand bg-paper pb-14 pt-12 md:pb-20 md:pt-16">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-[0.62rem] uppercase tracking-[0.16em] text-ink/65">
            <Link href="/" className="transition hover:text-clay">
              Home
            </Link>
            <span className="mx-2 text-ink/60">/</span>
            <span className="text-ink/70">{eyebrow}</span>
          </nav>
          <Reveal>
            <p className="eyebrow mt-10">{eyebrow}</p>
            <h1 className="display-section mt-4 max-w-4xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/65 md:text-base">
              {intro}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
              On this page
            </p>
            <ul className="mt-4 space-y-1.5">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block border-b border-sand py-2 text-xs text-ink/65 transition hover:text-clay"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-dashed border-sand-deep bg-paper/60 p-4">
              <p className="text-[0.7rem] leading-relaxed text-ink/65">
                Questions about this notice? Call the practice at {practice.phone}.
              </p>
              <a
                href={practice.phoneHref}
                className="mt-2 flex items-center gap-1.5 text-xs font-medium text-clay"
              >
                <Phone className="size-3" /> {practice.phone}
              </a>
            </div>
          </aside>

          <div className="max-w-[68ch] space-y-10">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-32">
                <h2 className="border-b border-sand pb-3 font-display text-2xl tracking-[-0.03em] text-ink">
                  {section.title}
                </h2>
                <div className="prose-site mt-4 space-y-3 text-sm leading-relaxed text-ink/65 [&_a]:text-clay [&_a]:underline [&_a]:underline-offset-4">
                  {section.body}
                </div>
              </section>
            ))}

            <div className="rounded-2xl border border-sand bg-paper p-6">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-clay">
                Contact the practice
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                {practice.name}
                <br />
                {practice.address.full}
                <br />
                {practice.phone} · {practice.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline">
                  <Link href="/contact">
                    Contact page <ArrowUpRight className="size-3.5" />
                  </Link>
                </Button>
                <Button asChild size="sm" variant="ghost">
                  <a href={practice.mapsUrl} target="_blank" rel="noreferrer">
                    Directions
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
