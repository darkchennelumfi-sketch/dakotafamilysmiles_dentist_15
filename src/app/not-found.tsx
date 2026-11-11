import Link from "next/link";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { practice } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[75vh] items-center overflow-hidden bg-pine py-20 text-cream">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #E0B264 0%, transparent 68%)" }}
        aria-hidden="true"
      />
      <div className="container-page relative">
        <Logo dark />
        <p className="mt-16 font-display text-[7rem] leading-none tracking-[-0.06em] text-cream/50 md:text-[11rem]">
          404
        </p>
        <h1 className="display-section -mt-4 max-w-3xl text-cream md:-mt-8">
          This page took a
          <br />
          different <span className="italic-accent">turn.</span>
        </h1>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/65 md:text-base">
          The page you were looking for is not here. Try the services directory, or
          call the practice and we will point you in the right direction.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="cream">
            <Link href="/">
              <ArrowLeft className="size-4" /> Back home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outlineLight">
            <Link href="/services">
              Browse services <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="ghost" className="text-cream/70 hover:bg-cream/10 hover:text-cream">
            <a href={practice.phoneHref}>
              <Phone className="size-4" /> {practice.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
