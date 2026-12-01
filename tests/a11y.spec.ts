import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/check",
  "/check?onTimePayments=97&utilization=30&creditAgeYears=4&accountTypes=2&hardInquiries=2",
  "/check?onTimePayments=abc&utilization=&creditAgeYears=5&accountTypes=2&hardInquiries=1",
  "/rates",
  "/learn",
  "/learn/credit-utilization",
];

for (const path of PAGES) {
  test(`no axe violations (WCAG 2.2 AA) on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}

test.describe("keyboard navigation", () => {
  test.skip(({ isMobile }) => isMobile, "keyboard tests target desktop");

  test("skip link is the first tab stop and moves focus to main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main")).toBeFocused();
  });

  test("score form can be completed and submitted with the keyboard only", async ({ page }) => {
    await page.goto("/check");
    await expect(page.locator("form[data-pending]")).toHaveCount(0);
    await page.getByLabel("On-time payments").focus();
    for (const value of ["100", "5", "25", "4", "0"]) {
      await page.keyboard.press("ControlOrMeta+a");
      await page.keyboard.type(value);
      await page.keyboard.press("Tab");
    }
    await expect(page.getByRole("button", { name: "Calculate" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { name: /score is 850/i })).toBeFocused();
  });

  test("scrollable rates table is keyboard focusable", async ({ page }) => {
    await page.goto("/rates");
    const region = page.getByRole("region", { name: /annual percentage rate/i });
    await region.focus();
    await expect(region).toBeFocused();
  });
});
