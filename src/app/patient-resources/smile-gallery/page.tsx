import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Images, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SmileGallery } from "@/components/smile-gallery";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Smile Gallery | Bismarck, ND",
  description:
    "An illustrated smile gallery from Dakota Family Smiles in Bismarck, North Dakota — visual studies of cosmetic and restorative treatment concepts.",
  path: "/patient-resources/smile-gallery",
});

export default function SmileGalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Smile gallery"
        title={
          <>
            Smiles,
            <br />
            in <span className="italic-accent">progress.</span>
          </>
        }
        description="A visual study of the treatments behind a smile makeover. These are original illustrations, not patient photographs or before-and-after claims."
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Patient Resources", href: "/patient-resources" },
              { label: "Smile Gallery" },
            ]}
          />
        }
      >
        <Button asChild size="lg">
          <Link href="/services/cosmetic-dentistry">
            Explore cosmetic care <ArrowRight className="size-4" />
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
              eyebrow="Illustrated concepts"
              title={
                <>
                  A look at the
                  <br />
                  <span className="italic-accent">thinking.</span>
                </>
              }
              description="Each plate explores a treatment idea — colour, proportion, repair or replacement. Open a plate to read what it is showing and follow the link to the treatment."
              action={
                <div className="flex max-w-[16rem] items-start gap-2 rounded-xl border border-dashed border-sand-deep bg-paper/60 p-3 text-[0.68rem] leading-relaxed text-ink/65">
                  <Images className="mt-0.5 size-4 shrink-0 text-clay" />
                  No patient photography is used on this page.
                </div>
              }
            />
          </Reveal>

          <div className="mt-10">
            <SmileGallery />
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <Reveal>
            <p className="eyebrow">A note on results</p>
            <h2 className="display-section mt-4">
              Every smile is
              <br />
              <span className="italic-accent">its own case.</span>
            </h2>
            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-ink/65">
              The illustrations on this page show concepts, not outcomes. A real plan
              starts with an examination, a conversation about what you want to change,
              and a clear explanation of what is appropriate for your teeth.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-sand bg-cream/50 p-6">
              <p className="text-sm font-medium text-ink">Ready to talk it through?</p>
              <p className="mt-2 text-xs leading-relaxed text-ink/65">
                Call the practice or request an appointment. The team will walk you
                through the options without pressure.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <Link href="/contact">Request appointment</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href="/services/cosmetic-dentistry">
                    Cosmetic care <ArrowUpRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
