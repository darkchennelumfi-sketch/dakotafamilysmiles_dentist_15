import type { Metadata } from "next";
import { ArrowRight, ClipboardList, LockKeyhole, Phone, Send } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MessageForm } from "@/components/message-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Patient Forms | Bismarck, ND",
  description:
    "Share your details with Dakota Family Smiles before your visit in Bismarck, North Dakota. Send a secure message or call 701-751-7300 for help.",
  path: "/patient-resources/patient-forms",
});

export default function PatientFormsPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient forms"
        title={
          <>
            Paperwork,
            <br />
            without the <span className="italic-accent">clipboard.</span>
          </>
        }
        description="Send the team a note before you arrive. Share your details, ask a question, or let them know what would make your visit easier."
        breadcrumbs={
          <Breadcrumbs
            light
            items={[
              { label: "Patient Resources", href: "/patient-resources" },
              { label: "Patient Forms" },
            ]}
          />
        }
      >
        <Button asChild size="lg">
          <a href="#forms">
            Send your details <ArrowRight className="size-4" />
          </a>
        </Button>
        <Button asChild size="lg" variant="outlineLight">
          <a href={practice.phoneHref}>
            <Phone className="size-4" /> {practice.phone}
          </a>
        </Button>
      </PageHero>

      <section id="forms" className="scroll-mt-28 py-20 md:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <MessageForm />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-4">
              <div className="rounded-2xl border border-sand bg-paper p-6">
                <span className="grid size-10 place-items-center rounded-full bg-cream text-clay">
                  <ClipboardList className="size-4" />
                </span>
                <h2 className="mt-5 font-display text-2xl tracking-[-0.03em] text-ink">
                  What to share
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  Your name, contact details, whether you are a new or returning
                  patient, and a short note about what you need. If you have insurance,
                  the team can talk through it at your visit.
                </p>
              </div>

              <div className="rounded-2xl border border-sand bg-paper p-6">
                <span className="grid size-10 place-items-center rounded-full bg-cream text-clay">
                  <LockKeyhole className="size-4" />
                </span>
                <h2 className="mt-5 font-display text-2xl tracking-[-0.03em] text-ink">
                  A note on privacy
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  This form is for non-urgent details. Please do not include medical
                  history or sensitive information. The team will collect what they
                  need through the practice&apos;s own process.
                </p>
              </div>

              <div className="rounded-2xl border border-dashed border-sand-deep bg-cream/50 p-6">
                <p className="text-sm font-medium text-ink">Prefer to call?</p>
                <a
                  href={practice.phoneHref}
                  className="mt-2 flex items-center gap-2 font-display text-2xl tracking-[-0.03em] text-ink transition hover:text-clay"
                >
                  <Phone className="size-4 text-clay" /> {practice.phone}
                </a>
                <p className="mt-2 text-xs leading-relaxed text-ink/65">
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
            <SectionHeading
              eyebrow="What happens next"
              title={
                <>
                  Three simple
                  <br />
                  <span className="italic-accent">steps.</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Send,
                title: "You send the note",
                body: "Share your details and what you need. The form is for non-urgent messages.",
              },
              {
                icon: Phone,
                title: "The team follows up",
                body: "If anything else is needed, the practice will contact you using the details you provided.",
              },
              {
                icon: ClipboardList,
                title: "You arrive prepared",
                body: "Bring a photo ID, your insurance card if you have one, and a list of medications.",
              },
            ].map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-sand bg-cream/40 p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid size-9 place-items-center rounded-full bg-paper text-clay">
                      <step.icon className="size-4" />
                    </span>
                    <span className="font-display text-sm text-clay">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/65">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
