"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { categories } from "@/lib/services";
import { doctors } from "@/lib/doctors";
import { meetUsLinks, patientResourceLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

type PaletteItem = {
  label: string;
  href: string;
  group: string;
  hint?: string;
};

const staticItems: PaletteItem[] = [
  { label: "Home", href: "/", group: "Pages" },
  { label: "Meet Us", href: "/meet-us", group: "Pages" },
  { label: "Services", href: "/services", group: "Pages" },
  { label: "Patient Resources", href: "/patient-resources", group: "Pages" },
  { label: "Contact & appointments", href: "/contact", group: "Pages" },
  { label: "Office Tour", href: "/office-tour", group: "Pages" },
  { label: "FAQ", href: "/faq", group: "Pages" },
  ...meetUsLinks.map((link) => ({
    label: link.label,
    href: link.href,
    group: "Meet Us",
    hint: link.description,
  })),
  ...doctors.map((doctor) => ({
    label: doctor.name,
    href: `/meet-us/meet-our-dentists/${doctor.slug}`,
    group: "Dentists",
    hint: doctor.role,
  })),
  ...patientResourceLinks.map((link) => ({
    label: link.label,
    href: link.href,
    group: "Patient Resources",
    hint: link.description,
  })),
  ...categories.flatMap((category) => [
    {
      label: category.name,
      href: `/services/${category.slug}`,
      group: "Services",
      hint: category.tagline,
    },
    ...category.treatments.map((treatment) => ({
      label: treatment.name,
      href: `/services/${category.slug}/${treatment.slug}`,
      group: category.name,
      hint: treatment.short,
    })),
  ]),
];

export function CommandPalette({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return staticItems.slice(0, 9);
    return staticItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(term) ||
          item.group.toLowerCase().includes(term) ||
          item.hint?.toLowerCase().includes(term),
      )
      .slice(0, 10);
  }, [query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  const select = (item: PaletteItem) => {
    setOpen(false);
    router.push(item.href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "group inline-flex h-9 items-center gap-2 rounded-full border border-ink/12 bg-paper/50 px-3 text-ink/65 transition hover:border-ink/25 hover:text-ink",
          className,
        )}
      >
        <Search className="size-3.5" />
        <span className="sr-only">Search the site</span>
        <span className="hidden text-[0.68rem] tracking-wide lg:inline">Search</span>
        <kbd className="hidden rounded border border-ink/12 bg-cream px-1.5 py-0.5 font-sans text-[0.55rem] font-semibold tracking-wide text-ink/65 lg:inline">
          ⌘K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          hideClose
          className="top-[12%] max-w-xl translate-y-0 overflow-hidden p-0 [animation:none]"
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">Search Dakota Family Smiles</DialogTitle>
          <div className="flex items-center gap-3 border-b border-sand px-5 py-4">
            <Search className="size-4 text-ink/65" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search treatments, pages, dentists…"
              className="h-8 w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/65"
              autoFocus
              aria-label="Search"
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  setActive((value) => Math.min(value + 1, results.length - 1));
                } else if (event.key === "ArrowUp") {
                  event.preventDefault();
                  setActive((value) => Math.max(value - 1, 0));
                } else if (event.key === "Enter" && results[active]) {
                  event.preventDefault();
                  select(results[active]);
                }
              }}
            />
            <kbd className="rounded border border-ink/10 bg-cream px-1.5 py-0.5 text-[0.55rem] font-semibold text-ink/65">
              ESC
            </kbd>
          </div>

          <div ref={listRef} className="max-h-[24rem] overflow-y-auto p-2" role="listbox" aria-label="Search results">
            {results.length === 0 ? (
              <p className="px-4 py-10 text-center text-sm text-ink/65">
                No matches. Try “crowns”, “hours” or “contact”.
              </p>
            ) : (
              results.map((item, index) => (
                <button
                  key={`${item.href}-${item.label}`}
                  type="button"
                  role="option"
                  aria-selected={index === active}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => select(item)}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left transition",
                    index === active ? "bg-sage/25" : "hover:bg-ink/[0.04]",
                  )}
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-ink">{item.label}</span>
                    <span className="mt-0.5 block truncate text-[0.68rem] text-ink/65">
                      {item.group}
                      {item.hint ? ` · ${item.hint}` : ""}
                    </span>
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-ink/65" />
                </button>
              ))
            )}
          </div>

          <div className="flex items-center justify-between border-t border-sand bg-cream/50 px-5 py-2.5 text-[0.58rem] uppercase tracking-[0.14em] text-ink/65">
            <span>↑ ↓ to navigate · ↵ to open</span>
            <span>Dakota Family Smiles</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
