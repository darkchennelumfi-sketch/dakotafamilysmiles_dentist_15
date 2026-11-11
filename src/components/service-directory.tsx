"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { categories } from "@/lib/services";
import { cn } from "@/lib/utils";

const all = categories.flatMap((category) =>
  category.treatments.map((treatment) => ({
    ...treatment,
    categoryName: category.name,
    categorySlug: category.slug,
  })),
);

export function ServiceDirectory() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("all");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return all.filter((item) => {
      const matchesCategory = active === "all" || item.categorySlug === active;
      const matchesTerm =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.short.toLowerCase().includes(term) ||
        item.categoryName.toLowerCase().includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [query, active]);

  return (
    <div>
      <div className="rounded-2xl border border-sand bg-paper p-4 md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/65" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search treatments…"
              aria-label="Search treatments"
              className="h-11 w-full rounded-full border border-ink/12 bg-cream/60 pl-10 pr-10 text-sm text-ink outline-none transition placeholder:text-ink/65 focus:border-clay focus:ring-2 focus:ring-clay/15"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-ink/65 transition hover:bg-ink/5 hover:text-ink"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </button>
            ) : null}
          </div>

          <div className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setActive("all")}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-2 text-[0.68rem] font-medium tracking-wide transition",
                active === "all"
                  ? "border-pine bg-pine text-cream"
                  : "border-ink/12 text-ink/65 hover:border-ink/30 hover:text-ink",
              )}
            >
              All treatments
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => setActive(category.slug)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-2 text-[0.68rem] font-medium tracking-wide transition",
                  active === category.slug
                    ? "border-pine bg-pine text-cream"
                    : "border-ink/12 text-ink/65 hover:border-ink/30 hover:text-ink",
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[0.62rem] uppercase tracking-[0.14em] text-ink/65" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "treatment" : "treatments"}
          {active !== "all"
            ? ` in ${categories.find((category) => category.slug === active)?.name}`
            : ""}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-sand-deep p-12 text-center">
          <p className="font-display text-2xl tracking-[-0.03em] text-ink">
            No treatment matches that search.
          </p>
          <p className="mt-2 text-sm text-ink/65">
            Try a different word, or call 701-751-7300 and ask the team directly.
          </p>
        </div>
      ) : (
        <div data-testid="treatment-results" className="mt-8 grid gap-3 md:grid-cols-2">
          {filtered.map((item) => (
            <Link
              key={`${item.categorySlug}-${item.slug}`}
              href={`/services/${item.categorySlug}/${item.slug}`}
              className="group card-lift flex items-start justify-between gap-5 rounded-xl border border-sand bg-paper/70 p-5"
            >
              <div>
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-clay">
                  {item.categoryName}
                </p>
                <h3 className="mt-2 font-display text-xl tracking-[-0.025em] text-ink">
                  {item.name}
                </h3>
                <p className="mt-1.5 max-w-[38ch] text-xs leading-relaxed text-ink/65">
                  {item.short}
                </p>
              </div>
              <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-ink/10 text-ink/65 transition group-hover:border-clay group-hover:bg-clay group-hover:text-cream">
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
