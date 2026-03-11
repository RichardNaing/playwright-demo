import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://www.confluenceinvestment.com/");
  const page1Promise = page.waitForEvent("popup");
  await page
    .getByRole("link", { name: "Asset Allocation Podcast - 3/6/" })
    .click();
  const page1 = await page1Promise;
  const page2Promise = page1.waitForEvent("popup");
  await page1
    .getByRole("link", {
      name: "Asset Allocation Bi-Weekly – #157 “The Dip That Didn’t Bounce” (Posted 3/6/26)",
    })
    .click();
  const page2 = await page2Promise;
  await expect(page1.locator("h2")).toContainText("Podcasts");
  await page1.getByRole("heading", { name: "EMAIL NEWSLETTER" }).click();
  await expect(page1.locator("#text-5")).toContainText("EMAIL NEWSLETTER");
});
