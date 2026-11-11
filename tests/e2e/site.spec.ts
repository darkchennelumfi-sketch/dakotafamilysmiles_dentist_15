import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/contact",
  "/meet-us",
  "/meet-us/meet-our-dentists",
  "/meet-us/meet-our-dentists/dr-brock-oukrop",
  "/meet-us/meet-our-dentists/dr-alison-just",
  "/meet-us/meet-our-dentists/dr-jordan-brummond",
  "/meet-us/meet-our-team",
  "/office-tour",
  "/services",
  "/services/cosmetic-dentistry",
  "/services/cosmetic-dentistry/dental-bonding",
  "/services/cosmetic-dentistry/dental-veneers",
  "/services/cosmetic-dentistry/smile-makeovers",
  "/services/cosmetic-dentistry/teeth-whitening-treatments",
  "/services/dental-technology",
  "/services/dental-technology/cerec-same-day-crowns",
  "/services/dental-technology/cone-beam-3d-imaging",
  "/services/dental-technology/digital-x-rays",
  "/services/dental-technology/soft-tissue-laser",
  "/services/general-family-dentistry",
  "/services/general-family-dentistry/childrens-dentistry",
  "/services/general-family-dentistry/dental-cleanings-exams",
  "/services/general-family-dentistry/dental-sealants",
  "/services/general-family-dentistry/emergency-dentistry",
  "/services/general-family-dentistry/fluoride-treatments",
  "/services/general-family-dentistry/night-guards",
  "/services/general-family-dentistry/oral-cancer-screenings",
  "/services/general-family-dentistry/scaling-root-planing",
  "/services/general-family-dentistry/sports-mouth-guards",
  "/services/general-family-dentistry/tmj-treatments",
  "/services/general-family-dentistry/tooth-extractions",
  "/services/general-family-dentistry/wisdom-teeth",
  "/services/restorative-dentistry",
  "/services/restorative-dentistry/dental-bridges",
  "/services/restorative-dentistry/dental-crowns",
  "/services/restorative-dentistry/dental-fillings",
  "/services/restorative-dentistry/dental-implants",
  "/services/restorative-dentistry/dental-inlays-onlays",
  "/services/restorative-dentistry/dentures",
  "/services/restorative-dentistry/root-canal-treatments",
  "/patient-resources",
  "/patient-resources/financial-options",
  "/patient-resources/patient-forms",
  "/patient-resources/reviews",
  "/patient-resources/smile-gallery",
  "/patient-resources/first-visit",
  "/faq",
  "/privacy-policy",
  "/cookie-policy",
] as const;

test.describe("route smoke", () => {
  for (const route of routes) {
    test(`${route} renders with metadata and JSON-LD`, async ({ page }) => {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);

      await expect(page.locator("main h1").first()).toBeVisible();
      await expect(page).toHaveTitle(/Dakota Family Smiles/);

      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute("href", /dakotafamilysmiles\.com/);

      expect(
        await page.locator('script[type="application/ld+json"]').count(),
      ).toBeGreaterThan(0);
    });
  }

  test("all expected routes are present exactly once in the sitemap", async ({
    request,
  }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const xml = await response.text();
    const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => new URL(match[1]).pathname,
    );

    expect(locations.sort()).toEqual([...routes].sort());
  });
});

test.describe("error handling", () => {
  test("unknown routes render the custom 404 with a way home", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /back home/i })).toBeVisible();
    await expect(page.getByText("404")).toBeVisible();
  });
});

test.describe("structured data", () => {
  test("treatment pages expose BreadcrumbList and a three-question FAQPage", async ({
    page,
  }) => {
    await page.goto("/services/restorative-dentistry/dental-fillings");

    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const data = jsonLd.map((value) => JSON.parse(value));

    const breadcrumb = data.find((item) => item["@type"] === "BreadcrumbList");
    expect(breadcrumb?.itemListElement).toHaveLength(4);

    const faq = data.find((item) => item["@type"] === "FAQPage");
    expect(faq?.mainEntity).toHaveLength(3);
    expect(faq?.mainEntity[0]).toMatchObject({
      "@type": "Question",
      acceptedAnswer: { "@type": "Answer" },
    });
  });

  test("the FAQ page lists every published question", async ({ page }) => {
    await page.goto("/faq");

    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const faq = jsonLd
      .map((value) => JSON.parse(value))
      .find((item) => item["@type"] === "FAQPage");

    expect(faq?.mainEntity).toHaveLength(15);
  });
});
