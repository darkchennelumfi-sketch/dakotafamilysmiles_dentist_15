import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/contact",
  "/services",
  "/services/restorative-dentistry/dental-implants",
  "/patient-resources/smile-gallery",
  "/faq",
  "/meet-us/meet-our-team",
  "/office-tour",
  "/patient-resources/patient-forms",
  "/privacy-policy",
];

test.describe("accessibility smoke", () => {
  for (const route of pages) {
    test(`${route} has no serious or critical axe violations`, async ({
      page,
    }) => {
      await page.goto(route, { waitUntil: "networkidle" });

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      const blocking = results.violations.filter((violation) =>
        ["serious", "critical"].includes(violation.impact ?? ""),
      );

      expect(
        blocking.map((violation) => ({
          id: violation.id,
          help: violation.help,
          targets: violation.nodes.map((node) => node.target),
        })),
      ).toEqual([]);
    });
  }
});
