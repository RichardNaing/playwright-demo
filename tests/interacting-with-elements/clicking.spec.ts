import { test } from "@playwright/test";

test("Clicking", async ({ page }) => {
  await page.goto("https://selectors-practice.onrender.com/");

  // 1. Single Click
  await page.click("//button[text()='login']");

  // 2. Double Click
  await page.dblclick("//span[@alt='toggle-switch']");
});
