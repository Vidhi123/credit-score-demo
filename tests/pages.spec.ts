import { expect, test } from "@playwright/test";

test("home page links to the checker", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "Check my score" }).click();
  await expect(page).toHaveURL(/\/check$/);
  await expect(
    page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Check score" }),
  ).toHaveAttribute("aria-current", "page");
});

test("learn guides are statically generated and navigable", async ({ page }) => {
  await page.goto("/learn");
  await page.getByRole("link", { name: /payment history/i }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Payment history" })).toBeVisible();
});

// With Cache Components the shell streams before notFound() runs, so the HTTP
// status stays 200 (documented Next.js 16 behaviour). Next.js still renders the
// not-found UI and injects a noindex robots tag, which is what we assert.
test("unknown guide renders the not-found page with noindex", async ({ page }) => {
  await page.goto("/learn/does-not-exist");
  await expect(page.getByRole("heading", { name: /could not be found/i })).toBeVisible();
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
});

test("rates page (ISR) renders a table and a generation timestamp", async ({ page }) => {
  await page.goto("/rates");
  await expect(page.getByRole("table")).toBeVisible();
  await expect(page.getByRole("rowheader", { name: "30-year fixed mortgage" })).toBeVisible();
  await expect(page.getByTestId("generated-at")).toHaveAttribute("datetime", /\d{4}-/);
});
