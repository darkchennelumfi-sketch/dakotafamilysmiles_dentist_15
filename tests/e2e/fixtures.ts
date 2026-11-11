import { test as base, expect, type Page } from "@playwright/test";

async function waitForHydration(page: Page) {
  await page.waitForFunction(
    () => document.documentElement.dataset.hydrated === "true",
  );
}

/**
 * Extends the default page fixture so every navigation waits until React has
 * hydrated the page. Interaction tests otherwise risk clicking a
 * server-rendered control before its client-side handler is attached.
 */
export const test = base.extend({
  page: async ({ page }, provide) => {
    const goto = page.goto.bind(page);
    page.goto = async (url, options) => {
      const response = await goto(url, options);
      await waitForHydration(page);
      return response;
    };
    await provide(page);
  },
});

export { expect };
