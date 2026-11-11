"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ConceptArt } from "@/components/concept-art";
import { galleryItems } from "@/lib/gallery";
import { cn } from "@/lib/utils";

const filters = ["All", "Cosmetic", "Technology", "Restorative"];

export function SmileGallery() {
  const [filter, setFilter] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  );

  const item = openIndex !== null ? items[openIndex] : null;

  const move = (direction: 1 | -1) => {
    if (openIndex === null) return;
    setOpenIndex((openIndex + direction + items.length) % items.length);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => {
              setFilter(option);
              setOpenIndex(null);
            }}
            className={cn(
              "rounded-full border px-4 py-2 text-[0.68rem] font-medium tracking-wide transition",
              filter === option
                ? "border-pine bg-pine text-cream"
                : "border-ink/12 text-ink/65 hover:border-ink/30 hover:text-ink",
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((entry, index) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setOpenIndex(index)}
            className="group text-left"
          >
            <span className="relative block aspect-[4/5] overflow-hidden rounded-xl border border-sand transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-lift)]">
              <ConceptArt variant={entry.variant} />
              <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-paper/80 text-ink/65 opacity-0 backdrop-blur transition group-hover:opacity-100">
                <Maximize2 className="size-3.5" />
              </span>
            </span>
            <span className="mt-3 flex items-start justify-between gap-2">
              <span>
                <span className="block font-display text-lg tracking-[-0.025em] text-ink">
                  {entry.title}
                </span>
                <span className="mt-0.5 block text-[0.62rem] uppercase tracking-[0.14em] text-ink/65">
                  {entry.category} · {entry.treatment}
                </span>
              </span>
              <ArrowUpRight className="mt-1 size-4 text-ink/65 transition group-hover:text-clay" />
            </span>
          </button>
        ))}
      </div>

      <Dialog open={item !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent
          className="max-w-4xl overflow-hidden p-0"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") move(1);
            if (event.key === "ArrowLeft") move(-1);
          }}
        >
          {item ? (
            <div className="grid md:grid-cols-[0.92fr_1.08fr]">
              <div className="relative min-h-[18rem] md:min-h-[30rem]">
                <ConceptArt variant={item.variant} />
              </div>
              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-clay">
                    {item.category} · Illustrated concept
                  </p>
                  <DialogTitle className="mt-3 text-3xl">{item.title}</DialogTitle>
                  <DialogDescription className="mt-3 text-sm leading-relaxed text-ink/65">
                    {item.caption}
                  </DialogDescription>
                  <p className="mt-5 text-[0.62rem] uppercase tracking-[0.14em] text-ink/65">
                    Related treatment
                  </p>
                  <p className="mt-1 font-display text-lg tracking-[-0.02em] text-ink">
                    {item.treatment}
                  </p>
                  <p className="mt-4 rounded-lg border border-dashed border-sand-deep bg-cream/60 p-3 text-[0.68rem] leading-relaxed text-ink/65">
                    This is original illustration, not a patient photograph. It is a
                    visual study, not a before-and-after or a promise of results.
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => move(-1)}
                      className="grid size-9 place-items-center rounded-full border border-ink/15 text-ink/65 transition hover:border-ink/40 hover:text-ink"
                      aria-label="Previous concept"
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(1)}
                      className="grid size-9 place-items-center rounded-full border border-ink/15 text-ink/65 transition hover:border-ink/40 hover:text-ink"
                      aria-label="Next concept"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={item.href}>
                      Explore treatment <ArrowUpRight className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
