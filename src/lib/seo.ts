import type { Metadata } from "next";
import { practice } from "@/lib/site";

export const siteUrl = "https://www.dakotafamilysmiles.com";

export type BreadcrumbJsonLdItem = {
  name: string;
  path?: string;
};

export function buildBreadcrumbJsonLd(items: BreadcrumbJsonLdItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: `${siteUrl}${item.path}` } : {}),
    })),
  };
}

export function buildFaqJsonLd(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

type MetaInput = {
  title: string;
  description: string;
  path: string;
};

export function buildMetadata({ title, description, path }: MetaInput): Metadata {
  const url = `${siteUrl}${path}`;
  const fullTitle = `${title} | Dakota Family Smiles`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Dakota Family Smiles",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}

export const dentistJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: practice.name,
  url: siteUrl,
  telephone: practice.phone,
  email: practice.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: practice.address.street,
    addressLocality: practice.address.city,
    addressRegion: practice.address.state,
    postalCode: practice.address.zip,
    addressCountry: "US",
  },
  areaServed: practice.serviceArea.map((city) => ({
    "@type": "City",
    name: city,
  })),
  sameAs: [practice.socials.facebook, practice.socials.instagram],
  openingHoursSpecification: practice.hours
    .filter((entry) => entry.opens && entry.closes)
    .map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.day,
      opens: entry.opens?.replace("a.m.", "AM").replace("p.m.", "PM"),
      closes: entry.closes?.replace("a.m.", "AM").replace("p.m.", "PM"),
    })),
  employee: practice.dentists.map((name) => ({
    "@type": "Person",
    name,
    jobTitle: "Dentist",
  })),
};
