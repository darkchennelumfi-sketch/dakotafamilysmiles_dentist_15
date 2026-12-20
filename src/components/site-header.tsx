"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { CommandPalette } from "@/components/command-palette";
import { meetUsLinks, patientResourceLinks, practice } from "@/lib/site";
import { categories } from "@/lib/services";
import { cn } from "@/lib/utils";

type MenuKey = "meet" | "services" | "resources" | null;

function DesktopPanel({
  menu,
  onNavigate,
}: {
  menu: Exclude<MenuKey, null>;
  onNavigate: () => void;
}) {
  if (menu === "meet") {
    return (
      <div className="grid gap-8 md:grid-cols-[0.9fr_1.6fr]">
        <div className="rounded-xl bg-pine p-6 text-cream">
          <p className="eyebrow eyebrow-light">Meet the practice</p>
          <p className="mt-4 font-display text-2xl leading-tight tracking-[-0.03em]">
            Three dentists. One coordinated team.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-cream/65">
            Personalized care for every member of the family, in Bismarck and the
            surrounding communities.
          </p>
          <Link
            href="/meet-us"
            onClick={onNavigate}
            className="mt-5 inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold"
          >
            Meet us <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {meetUsLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className="group rounded-xl border border-transparent p-4 transition hover:border-sand hover:bg-cream/60"
            >
              <span className="flex items-center justify-between gap-2 font-display text-lg tracking-[-0.02em] text-ink">
                {link.label}
                <ArrowRight className="size-3.5 -translate-x-1 text-clay opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              </span>
              <span className="mt-1 block text-xs text-ink/65">{link.description}</span>
            </Link>
          ))}
          <div className="rounded-xl border border-dashed border-sand p-4 sm:col-span-2">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
              Dentists
            </p>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {practice.dentists.map((dentist, index) => (
                <Link
                  key={dentist}
                  href={`/meet-us/meet-our-dentists/${["dr-brock-oukrop", "dr-alison-just", "dr-jordan-brummond"][index]}`}
                  onClick={onNavigate}
                  className="text-xs text-ink/65 transition hover:text-clay"
                >
                  {dentist}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (menu === "resources") {
    return (
      <div className="grid gap-8 md:grid-cols-[0.9fr_1.6fr]">
        <div className="rounded-xl bg-sage/25 p-6">
          <p className="eyebrow">Before your visit</p>
          <p className="mt-4 font-display text-2xl leading-tight tracking-[-0.03em] text-ink">
            The practical bits, in one place.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-ink/65">
            Questions about cost, forms, reviews or what happens at your first
            appointment? Start here.
          </p>
          <Link
            href="/patient-resources"
            onClick={onNavigate}
            className="mt-5 inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-clay"
          >
            All resources <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {patientResourceLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className="group flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 transition hover:bg-cream/70"
            >
              <span>
                <span className="block text-sm text-ink transition group-hover:text-clay">
                  {link.label}
                </span>
                <span className="mt-0.5 block text-[0.68rem] text-ink/65">
                  {link.description}
                </span>
              </span>
              <ArrowRight className="mt-1 size-3.5 shrink-0 text-ink/20 transition group-hover:text-clay" />
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-7 md:grid-cols-4">
        {categories.map((category) => (
          <div key={category.slug}>
            <Link
              href={`/services/${category.slug}`}
              onClick={onNavigate}
              className="group flex items-baseline gap-2 border-b border-sand pb-2.5"
            >
              <span className="text-[0.55rem] font-semibold tracking-[0.14em] text-clay">
                {category.index}
              </span>
              <span className="font-display text-base leading-tight tracking-[-0.02em] text-ink transition group-hover:text-clay">
                {category.name}
              </span>
            </Link>
            <ul className="mt-2.5 space-y-1">
              {category.treatments.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    href={`/services/${category.slug}/${treatment.slug}`}
                    onClick={onNavigate}
                    className="block py-0.5 text-[0.72rem] leading-snug text-ink/65 transition hover:text-clay"
                  >
                    {treatment.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-cream px-5 py-3.5">
        <p className="text-xs text-ink/65">
          Not sure where to start?{" "}
          <span className="text-ink">Call {practice.phone}</span> and we&apos;ll point
          you in the right direction.
        </p>
        <div className="flex items-center gap-3">
          <Button asChild size="sm" variant="outline">
            <Link href="/services" onClick={onNavigate}>
              All services
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/contact" onClick={onNavigate}>
              Request appointment
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid size-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-ink/40 lg:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="size-5" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          hideClose
          className="left-0 top-0 h-dvh w-full max-w-none translate-x-0 translate-y-0 overflow-y-auto rounded-none border-0 bg-cream p-0 [animation:none]"
          aria-describedby={undefined}
        >
          <div className="flex min-h-dvh flex-col">
            <div className="flex items-center justify-between border-b border-sand px-5 py-4">
              <Logo />
              <DialogClose asChild>
                <button
                  type="button"
                  className="grid size-10 place-items-center rounded-full border border-ink/15 text-ink"
                  aria-label="Close navigation menu"
                >
                  <X className="size-5" />
                </button>
              </DialogClose>
            </div>

            <div className="flex-1 px-5 py-6">
              <DialogTitle className="sr-only">Site navigation</DialogTitle>
              <nav aria-label="Mobile navigation" className="space-y-1">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-ink/8 py-3 font-display text-2xl tracking-[-0.03em] text-ink"
                >
                  Home <ArrowRight className="size-4 text-clay" />
                </Link>

                {[
                  {
                    key: "meet",
                    label: "Meet Us",
                    href: "/meet-us",
                    links: meetUsLinks.map((link) => ({
                      label: link.label,
                      href: link.href,
                    })),
                  },
                  {
                    key: "services",
                    label: "Services",
                    href: "/services",
                    links: categories.map((category) => ({
                      label: category.name,
                      href: `/services/${category.slug}`,
                    })),
                  },
                  {
                    key: "resources",
                    label: "Patient Resources",
                    href: "/patient-resources",
                    links: patientResourceLinks.map((link) => ({
                      label: link.label,
                      href: link.href,
                    })),
                  },
                ].map((item) => (
                  <div key={item.key} className="border-b border-ink/8">
                    <button
                      type="button"
                      onClick={() => setSection(section === item.key ? null : item.key)}
                      className="flex w-full items-center justify-between py-3 text-left font-display text-2xl tracking-[-0.03em] text-ink"
                      aria-expanded={section === item.key}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "size-5 text-clay transition-transform duration-300",
                          section === item.key && "rotate-180",
                        )}
                      />
                    </button>
                    {section === item.key ? (
                      <div className="pb-4">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-clay"
                        >
                          View all {item.label}
                        </Link>
                        {item.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="block py-1.5 text-sm text-ink/65"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-ink/8 py-3 font-display text-2xl tracking-[-0.03em] text-ink"
                >
                  Contact <ArrowRight className="size-4 text-clay" />
                </Link>
              </nav>

              <div className="mt-7 space-y-3 rounded-xl bg-paper p-4">
                <a
                  href={practice.phoneHref}
                  className="flex items-center gap-3 text-sm text-ink"
                >
                  <Phone className="size-4 text-clay" /> {practice.phone}
                </a>
                <a
                  href={practice.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-sm text-ink/70"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-clay" />
                  {practice.address.full}
                </a>
                <p className="flex items-center gap-3 text-xs text-ink/65">
                  <Clock className="size-4 text-clay" />
                  Mon–Thu 8–5 · Fri 8–1
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 border-t border-sand bg-cream/95 p-4 backdrop-blur">
              <Button asChild size="lg" className="w-full">
                <Link href="/contact" onClick={() => setOpen(false)}>
                  <CalendarDays className="size-4" /> Request appointment
                </Link>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    const onClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  const toggle = (menu: Exclude<MenuKey, null>) =>
    setOpenMenu((current) => (current === menu ? null : menu));

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-ink text-cream/70 md:block">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.62rem] uppercase tracking-[0.16em]">
          <a
            href={practice.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition hover:text-cream"
          >
            <MapPin className="size-3 text-gold" />
            {practice.address.full}
          </a>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2 text-cream/65">
              <Clock className="size-3 text-gold" />
              Mon–Thu 8–5 · Fri 8–1
            </span>
            <a
              href={practice.phoneHref}
              className="flex items-center gap-2 text-cream transition hover:text-gold"
            >
              <Phone className="size-3" />
              {practice.phone}
            </a>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b bg-cream/90 backdrop-blur-xl transition-[box-shadow,border-color] duration-300",
          scrolled ? "border-sand shadow-[0_12px_40px_-30px_rgba(13,33,29,0.65)]" : "border-transparent",
        )}
      >
        <div ref={navRef} className="container-page relative flex h-[4.5rem] items-center justify-between gap-4 md:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className="whitespace-nowrap rounded-full px-3 py-2 text-[0.8rem] text-ink/70 transition hover:bg-ink/[0.04] hover:text-ink"
            >
              Home
            </Link>

            {[
              { key: "meet" as const, label: "Meet Us", href: "/meet-us" },
              { key: "services" as const, label: "Services", href: "/services" },
              {
                key: "resources" as const,
                label: "Patient Resources",
                href: "/patient-resources",
              },
            ].map((item) => (
              <div key={item.key} className="relative">
                <button
                  type="button"
                  onClick={() => toggle(item.key)}
                  onMouseEnter={() => setOpenMenu(item.key)}
                  className={cn(
                    "flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[0.8rem] transition",
                    openMenu === item.key
                      ? "bg-ink/[0.055] text-ink"
                      : "text-ink/70 hover:bg-ink/[0.04] hover:text-ink",
                  )}
                  aria-expanded={openMenu === item.key}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      openMenu === item.key && "rotate-180",
                    )}
                  />
                </button>
              </div>
            ))}

            <Link
              href="/contact"
              className="whitespace-nowrap rounded-full px-3 py-2 text-[0.8rem] text-ink/70 transition hover:bg-ink/[0.04] hover:text-ink"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <CommandPalette className="hidden sm:inline-flex lg:hidden xl:inline-flex" />
            <a
              href={practice.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap text-sm font-medium text-ink transition hover:text-clay xl:flex"
            >
              <Phone className="size-3.5 text-clay" />
              {practice.phone}
            </a>
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/contact">
                Request appointment <ArrowRight className="size-3.5" />
              </Link>
            </Button>
            <MobileNav />
          </div>

          {openMenu ? (
            <div
              className="absolute inset-x-0 top-full hidden border-t border-sand bg-cream/95 shadow-[0_40px_80px_-40px_rgba(13,33,29,0.55)] backdrop-blur-xl lg:block"
              onMouseLeave={() => setOpenMenu(null)}
              role="region"
              aria-label={`${openMenu} menu`}
            >
              <div className="container-page py-8">
                <DesktopPanel menu={openMenu} onNavigate={() => setOpenMenu(null)} />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
