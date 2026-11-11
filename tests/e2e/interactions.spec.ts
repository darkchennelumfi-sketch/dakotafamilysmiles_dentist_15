import { expect, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      window.localStorage.clear();
    } catch {
      // Storage can be unavailable on the initial blank document.
    }
  });
});

test("command palette searches and navigates by keyboard", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  const search = dialog.getByRole("textbox", { name: "Search" });
  await search.fill("veneers");

  const firstOption = dialog.getByRole("option").first();
  await expect(firstOption).toContainText("Dental Veneers");
  await search.press("Enter");

  await expect(page).toHaveURL(
    /\/services\/cosmetic-dentistry\/dental-veneers$/,
  );
});

test("desktop services menu opens on hover and follows a treatment link", async ({
  page,
}) => {
  await page.goto("/");

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("button", { name: "Services", exact: true })
    .hover();

  const menu = page.getByRole("region", { name: "services menu" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Dental Implants" }).click();

  await expect(page).toHaveURL(
    /\/services\/restorative-dentistry\/dental-implants$/,
  );
});

test("review carousel advances with its controls", async ({ page }) => {
  await page.goto("/");

  const carousel = page.getByRole("region", { name: "Patient reviews" });
  await carousel.scrollIntoViewIfNeeded();
  await carousel.hover();

  const quote = carousel.locator("blockquote");
  const firstQuote = await quote.innerText();

  await carousel.getByRole("button", { name: "Next review" }).click();
  await expect(quote).not.toHaveText(firstQuote);

  const currentDot = carousel
    .getByRole("button", { name: /Show review from/ })
    .and(page.locator('[aria-current="true"]'));
  await expect(currentDot).toHaveCount(1);
});

test("FAQ accordions expand and collapse", async ({ page }) => {
  await page.goto("/faq");

  const button = page.locator("#group-1 button[aria-expanded]").first();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("services directory filters treatments", async ({ page }) => {
  await page.goto("/services");

  const search = page.getByRole("searchbox", { name: "Search treatments" });
  await search.fill("implant");

  await expect(page.getByText("1 treatment", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Dental Implants/ }).first(),
  ).toBeVisible();
  await expect(
    page.getByTestId("treatment-results").locator("a"),
  ).toHaveCount(1);

  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByText("27 treatments", { exact: true })).toBeVisible();
  await expect(
    page.getByTestId("treatment-results").locator("a"),
  ).toHaveCount(27);

  await page.getByRole("button", { name: "Restorative Dentistry" }).click();
  await expect(
    page.getByText(/treatments in Restorative Dentistry$/),
  ).toBeVisible();
  const restorativeCount = await page
    .getByTestId("treatment-results")
    .locator("a")
    .count();
  expect(restorativeCount).toBeGreaterThan(0);
  expect(restorativeCount).toBeLessThan(27);
  await expect(
    page.getByTestId("treatment-results").getByText("Dental Implants"),
  ).toBeVisible();

  await page.getByRole("button", { name: "All treatments" }).click();
  await expect(
    page.getByTestId("treatment-results").locator("a"),
  ).toHaveCount(27);
});

test("gallery lightbox supports keyboard navigation and Escape", async ({
  page,
}) => {
  await page.goto("/patient-resources/smile-gallery");

  const cards = page.locator("main button.group.text-left");
  await expect(cards).toHaveCount(6);
  await page.getByRole("button", { name: "Cosmetic", exact: true }).click();
  await expect(cards).toHaveCount(3);
  await expect(cards.first()).toContainText("Cosmetic");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(cards).toHaveCount(6);

  await page.getByRole("button", { name: /The quiet refresh/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("Related treatment");
  await expect(
    dialog.getByRole("heading", { name: "The quiet refresh" }),
  ).toBeVisible();

  await page.keyboard.press("ArrowRight");
  await expect(
    dialog.getByRole("heading", { name: "Softly defined" }),
  ).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("appointment request validates, summarises and submits", async ({
  page,
}) => {
  await page.goto("/contact");
  const form = page.locator("#request form");

  await form.getByRole("button", { name: /Continue/ }).click();
  await expect(
    form.getByRole("alert").filter({ hasText: /Choose a service/ }),
  ).toBeVisible();

  await page.locator("#service").click();
  await page.getByRole("option", { name: "Dental Implants" }).click();
  await page.locator("#day").click();
  await page.getByRole("option", { name: "Any weekday" }).click();
  await page.locator("#time").click();
  await page.getByRole("option", { name: "Morning" }).click();
  await form.getByRole("button", { name: /Continue/ }).click();

  await expect(page.locator("#name")).toBeVisible();
  await page.locator("#name").fill("Test Patient");
  await page.locator("#email").fill("test@example.com");
  await page.locator("#phone").fill("701-555-0123");
  await expect
    .poll(() =>
      page.evaluate(() => window.localStorage.getItem("dfs-appointment-draft")),
    )
    .toContain("Test Patient");
  await form.getByRole("button", { name: /Continue/ }).click();

  await expect(page.locator("#consent")).toBeVisible();
  const summary = form.getByText("Your request").locator("..");
  await expect(summary).toContainText("Dental Implants");
  await expect(summary).toContainText("Any weekday");
  await expect(summary).toContainText("Morning");
  await expect(summary).not.toContainText("restorative-dentistry");
  await expect(summary).not.toContainText("morning");

  await page.locator("#consent").check();
  await form.getByRole("button", { name: /Send request/ }).click();
  await expect(
    page.getByRole("heading", { name: "Request received." }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(() => window.localStorage.getItem("dfs-appointment-draft")),
    )
    .toBeNull();
});

test("patient message form submits", async ({ page }) => {
  await page.goto("/patient-resources/patient-forms");
  const form = page.locator("#forms form");

  await page.locator("#forms-name").fill("Test Patient");
  await page.locator("#forms-email").fill("test@example.com");
  await page.locator("#forms-phone").fill("701-555-0123");
  await page
    .locator("#forms-message")
    .fill("I would like to ask about my first visit.");
  await page.locator("#forms-consent").check();

  await form.getByRole("button", { name: /Send message/ }).click();
  await expect(
    page.getByRole("heading", { name: "Your details are on their way." }),
  ).toBeVisible();
});

test("footer privacy choices links to the relevant policy section", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByRole("link", { name: "Your Privacy Choices" }).click();
  await expect(page).toHaveURL(/\/privacy-policy#your-choices$/);
  await expect(page.locator("#your-choices")).toBeVisible();
});

test("key pages load without console or page errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  for (const route of [
    "/",
    "/contact",
    "/services",
    "/services/restorative-dentistry/dental-implants",
    "/patient-resources/smile-gallery",
    "/faq",
    "/meet-us/meet-our-team",
  ]) {
    await page.goto(route, { waitUntil: "networkidle" });
  }

  expect(errors).toEqual([]);
});

test.describe("mobile", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });

  test("mobile navigation opens, expands and follows a link", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await page.getByRole("button", { name: "Services", exact: true }).click();
    const categoryLink = page.getByRole("link", {
      name: "Cosmetic Dentistry",
      exact: true,
    });
    await expect(categoryLink).toBeVisible();
    await categoryLink.click();

    await expect(page).toHaveURL(/\/services\/cosmetic-dentistry$/);
    await expect(
      page.getByRole("heading", { level: 1 }),
    ).toContainText(/cosmetic/i);
  });

  test("key pages have no horizontal overflow", async ({ page }) => {
    for (const route of [
      "/",
      "/contact",
      "/services",
      "/services/cosmetic-dentistry/dental-veneers",
      "/patient-resources/reviews",
      "/patient-resources/smile-gallery",
      "/faq",
      "/meet-us",
      "/office-tour",
    ]) {
      await page.goto(route, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow on ${route}`).toBeLessThanOrEqual(1);
    }
  });
});
