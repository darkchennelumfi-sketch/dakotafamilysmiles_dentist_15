import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/brand-icons";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/services";
import { practice } from "@/lib/site";

const siteLinks = [
  { label: "Home", href: "/" },
  { label: "Meet Us", href: "/meet-us" },
  { label: "Our Dentists", href: "/meet-us/meet-our-dentists" },
  { label: "Meet Our Team", href: "/meet-us/meet-our-team" },
  { label: "Office Tour", href: "/office-tour" },
  { label: "Services", href: "/services" },
  { label: "Patient Resources", href: "/patient-resources" },
  { label: "Contact", href: "/contact" },
];

const resourceLinks = [
  { label: "Financial Options", href: "/patient-resources/financial-options" },
  { label: "Patient Forms", href: "/patient-resources/patient-forms" },
  { label: "Reviews", href: "/patient-resources/reviews" },
  { label: "Smile Gallery", href: "/patient-resources/smile-gallery" },
  { label: "Your First Visit", href: "/patient-resources/first-visit" },
  { label: "FAQ", href: "/faq" },
];

export function SiteFooter() {
  return (
    <footer className="grain relative overflow-hidden bg-ink text-cream">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-24 size-[30rem] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #A9C3B0 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 border-b border-cream/10 py-12 md:flex-row md:items-end md:justify-between md:py-16">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-md font-display text-[1.6rem] leading-[1.15] tracking-[-0.03em] text-cream/90 md:text-[2rem]">
              High-quality, personalized dental care for every member of the family.
            </p>
            <p className="mt-3 text-[0.68rem] uppercase tracking-[0.2em] text-cream/65">
              Bismarck · Mandan · Washburn · Beulah · Wilton
            </p>
          </div>
          <Button asChild size="lg" variant="cream">
            <Link href="/contact">
              Request an appointment <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.1fr_0.8fr_0.9fr_1.2fr]">
          <div>
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Visit
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.8rem] text-cream/65 transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="text-[0.8rem] text-cream/65 transition hover:text-cream"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-[0.8rem] text-gold/90 transition hover:text-gold"
                >
                  View all <ArrowUpRight className="size-3" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Patient care
            </p>
            <ul className="mt-4 space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.8rem] text-cream/65 transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Contact
            </p>
            <ul className="mt-4 space-y-3.5 text-[0.8rem]">
              <li>
                <a
                  href={practice.phoneHref}
                  className="flex items-center gap-2.5 text-cream/80 transition hover:text-cream"
                >
                  <Phone className="size-3.5 text-gold/70" /> {practice.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${practice.email}`}
                  className="flex items-center gap-2.5 text-cream/65 transition hover:text-cream"
                >
                  <Mail className="size-3.5 text-gold/70" /> {practice.email}
                </a>
              </li>
              <li>
                <a
                  href={practice.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 text-cream/65 transition hover:text-cream"
                >
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold/70" />
                  {practice.address.full}
                </a>
              </li>
            </ul>

            <div className="mt-5 rounded-xl border border-cream/10 bg-cream/[0.035] p-4">
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-cream/65">
                Hours
              </p>
              <p className="mt-2 text-[0.78rem] text-cream/70">
                Mon–Thu · 8:00 a.m. – 5:00 p.m.
              </p>
              <p className="text-[0.78rem] text-cream/70">Friday · 8:00 a.m. – 1:00 p.m.</p>
              <p className="text-[0.78rem] text-cream/65">Saturday & Sunday · Closed</p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={practice.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Dakota Family Smiles on Facebook"
                className="grid size-9 place-items-center rounded-full border border-cream/15 text-cream/65 transition hover:border-gold/50 hover:text-gold"
              >
                <FacebookIcon className="size-3.5" />
              </a>
              <a
                href={practice.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Dakota Family Smiles on Instagram"
                className="grid size-9 place-items-center rounded-full border border-cream/15 text-cream/65 transition hover:border-gold/50 hover:text-gold"
              >
                <InstagramIcon className="size-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative select-none overflow-hidden border-t border-cream/10 pt-8">
          <p className="whitespace-nowrap font-display text-[clamp(2.6rem,8.6vw,8rem)] leading-[0.8] tracking-[-0.055em] text-cream/[0.055]">
            Dakota Family Smiles
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/10 py-6 text-[0.62rem] uppercase tracking-[0.14em] text-cream/65 md:flex-row md:items-center md:justify-between">
          <p>{practice.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition hover:text-cream/70">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="transition hover:text-cream/70">
              Cookie Policy
            </Link>
            <span className="hidden text-cream/65 md:inline">|</span>
            <Link
              href="/privacy-policy#your-choices"
              className="transition hover:text-cream/70"
            >
              Your Privacy Choices
            </Link>
          </div>
          <p className="text-cream/65">Bismarck, North Dakota</p>
        </div>
      </div>
    </footer>
  );
}
