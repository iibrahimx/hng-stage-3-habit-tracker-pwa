import { test, expect } from "@playwright/test";

test("full app flow", async ({ page }) => {
  await page.goto("/signup");

  await page.fill('[data-testid="auth-signup-email"]', "e2e@example.com");
  await page.fill('[data-testid="auth-signup-password"]', "password123");
  await page.click('[data-testid="auth-signup-submit"]');

  await expect(page).toHaveURL("/dashboard");

  await page.click('[data-testid="create-habit-button"]');

  await page.fill('[data-testid="habit-name-input"]', "Exercise");
  await page.fill('[data-testid="habit-description-input"]', "Daily workout");
  await page.click('[data-testid="habit-save-button"]');

  await expect(
    page.locator('[data-testid="habit-card-exercise"]'),
  ).toBeVisible();

  await page.click('[data-testid="habit-complete-exercise"]');

  await page.click('[data-testid="habit-edit-exercise"]');

  await page.fill('[data-testid="habit-name-input"]', "Workout");
  await page.click('[data-testid="habit-save-button"]');

  await expect(
    page.locator('[data-testid="habit-card-workout"]'),
  ).toBeVisible();

  await page.click('[data-testid="habit-delete-workout"]');
  await page.click('[data-testid="confirm-delete-button"]');

  await expect(
    page.locator('[data-testid="habit-card-workout"]'),
  ).not.toBeVisible();

  await page.click('[data-testid="auth-logout-button"]');

  await expect(page).toHaveURL("/login");
});
