import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
});

test('home link points to the home page', async ({ page }) => {
  await expect(page.locator('[data-test="nav-home"]')).toHaveAttribute('href', /^#?\/$/);
});

test('contact link has the right text', async ({ page }) => {
  await expect(page.locator('[data-test="nav-contact"]')).toHaveText('Contact');
});

test('sign in link opens the login page', async ({ page }) => {
  await page.locator('[data-test="sign-in"]').click();
  await expect(page).toHaveURL(/auth\/login/);
});
