import { test, expect, chromium } from "@playwright/test";

const URL = "https://selectors-practice.onrender.com/";

test.describe("Risk-Based Test Suite", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });

  // ── ATC-001 Login ──
  test("ATC-001: Login with valid credentials", async ({ page }) => {
    await page.fill("#username", "admin");
    await page.fill("#password", "password");
    await page.click('button:has-text("Login")');
    await expect(page.locator("#login-result")).toBeVisible();
  });

  // ── ATC-005 Alert ──
  test("ATC-005: Accept Alert dialog", async ({ page }) => {
    page.on("dialog", (dialog) => dialog.accept());
    await page.click('button:has-text("Show Alert")');
    await expect(page.locator("#alert-result")).toBeVisible();
  });

  // ── ATC-007 Prompt ──
  test("ATC-007: Prompt dialog input", async ({ page }) => {
    page.on("dialog", async (dialog) => {
      await dialog.accept("John");
    });
    await page.click('button:has-text("Show Prompt")');
    await expect(page.locator("#prompt-result")).toContainText("John");
  });

  // ── ATC-008 File Upload ──
  test("ATC-008: Upload file and verify name", async ({ page }) => {
    await page.setInputFiles('input[type="file"]', "test-assets/sample.txt");
    await expect(page.locator("#file-name")).toContainText("sample.txt");
  });

  // ── ATC-009 File Download ──
  test("ATC-009: Download single file", async ({ page }) => {
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.click('button:has-text("Download Single File")'),
    ]);
    const path = await download.path();
    expect(path).toBeTruthy();
  });

  // ── ATC-010 Drag & Drop ──
  test("ATC-010: Drag box into drop zone", async ({ page }) => {
    await page.dragAndDrop("#drag-box", "#drop-zone");
    await expect(page.locator("#drop-result")).toContainText("dropped");
  });

  // ── ATC-011 New Tab ──
  test("ATC-011: Open page in new tab", async ({ page, context }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      page.click('button:has-text("Open Page in New Tab")'),
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/example\.com/);
  });

  // ── ATC-012 Iframe ──
  test("ATC-012: Interact with iframe element", async ({ page }) => {
    const frame = page.frameLocator("iframe");
    await frame.locator("#iframe-input").fill("test value");
    await expect(frame.locator("#iframe-result")).toBeVisible();
  });

  //   // ── ATC-013 Dynamic Load ──
  //   test("ATC-013: Dynamic load and next step", async ({ page }) => {
  //     await page.click('button:has-text("Load Data")');
  //     await expect(page.locator("#loaded-data")).toBeVisible({ timeout: 10000 });
  //     await page.click('button:has-text("Next Step")');
  //   });
});
//test in progress
