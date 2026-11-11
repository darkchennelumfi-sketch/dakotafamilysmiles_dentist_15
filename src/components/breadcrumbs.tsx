import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  light = false,
  className,
}: {
  items: Crumb[];
  light?: boolean;
  className?: string;
}) {
  const jsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    ...items.map((item) => ({ name: item.label, path: item.href })),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className={cn("text-[0.68rem] uppercase tracking-[0.16em]", className)}>
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link
              href="/"
              className={cn(
                "transition-colors",
                light ? "text-cream/65 hover:text-cream" : "text-ink/65 hover:text-clay",
              )}
            >
              Home
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              <ChevronRight
                className={cn("size-3", light ? "text-cream/65" : "text-ink/65")}
                aria-hidden="true"
              />
              {item.href && index < items.length - 1 ? (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    light ? "text-cream/65 hover:text-cream" : "text-ink/65 hover:text-clay",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={cn(light ? "text-cream/85" : "text-ink/80")} aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
