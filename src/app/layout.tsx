import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Outfit } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { dentistJsonLd, siteUrl } from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dakota Family Smiles | Dentist in Bismarck, ND",
  description:
    "High-quality, personalized dental care in Bismarck, North Dakota, for every member of your family. Welcoming patients from Mandan, Washburn, Beulah and Wilton.",
  applicationName: "Dakota Family Smiles",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Dakota Family Smiles | Dentist in Bismarck, ND",
    description:
      "High-quality, personalized dental care in Bismarck, North Dakota, for every member of your family.",
    url: siteUrl,
    siteName: "Dakota Family Smiles",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dakota Family Smiles | Dentist in Bismarck, ND",
    description:
      "High-quality, personalized dental care in Bismarck, North Dakota, for every member of your family.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#123a32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={`${fraunces.variable} ${outfit.variable} ${caveat.variable}`}>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-pine focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistJsonLd) }}
        />
      </body>
    </html>
  );
}
