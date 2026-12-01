import { expect, test } from "@playwright/test";
import { calculateScore } from "../src/lib/score";

test.describe("score model", () => {
  test("perfect habits score in the exceptional band", () => {
    const r = calculateScore({
      onTimePayments: 100,
      utilization: 5,
      creditAgeYears: 25,
      accountTypes: 4,
      hardInquiries: 0,
    });
    expect(r.score).toBe(850);
    expect(r.band.label).toBe("Exceptional");
  });

  test("poor habits score in the poor band", () => {
    const r = calculateScore({
      onTimePayments: 70,
      utilization: 95,
      creditAgeYears: 0,
      accountTypes: 0,
      hardInquiries: 8,
    });
    expect(r.score).toBe(300);
    expect(r.band.label).toBe("Poor");
  });
});

test.describe("check page (SSR)", () => {
  test("calculates a score from the form", async ({ page }) => {
    await page.goto("/check");
    await expect(page.locator("form[data-pending]")).toHaveCount(0);
    await page.getByLabel("On-time payments").fill("100");
    await page.getByLabel("Credit utilization").fill("5");
    await page.getByLabel("Age of oldest account").fill("25");
    await page.getByLabel("Types of credit").fill("4");
    await page.getByLabel("Hard inquiries (last 12 months)").fill("0");
    await page.getByRole("button", { name: "Calculate" }).click();

    const heading = page.getByRole("heading", {
      name: /your estimated score is 850/i,
    });
    await expect(heading).toBeVisible();
    await expect(heading).toBeFocused();
    await expect(page).toHaveURL(/onTimePayments=100/);
  });

  test("result is server-rendered from the URL (works without JS)", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(
      "/check?onTimePayments=100&utilization=5&creditAgeYears=25&accountTypes=4&hardInquiries=0",
    );
    await expect(page.getByTestId("score")).toHaveText("850");
    await context.close();
  });

  test("shows accessible validation errors", async ({ page }) => {
    await page.goto(
      "/check?onTimePayments=150&utilization=&creditAgeYears=5&accountTypes=2&hardInquiries=1",
    );
    const summary = page.getByRole("heading", { name: /2 problems/i });
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();

    const onTime = page.getByLabel("On-time payments");
    await expect(onTime).toHaveAttribute("aria-invalid", "true");
    await expect(onTime).toHaveAccessibleDescription(/between 0 and 100/);

    // The error summary links jump to the offending field.
    await page.getByRole("link", { name: /utilization/i }).click();
    await expect(page).toHaveURL(/#utilization$/);
  });
});
