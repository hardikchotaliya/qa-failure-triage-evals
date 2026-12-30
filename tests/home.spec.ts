import { test, expect } from '@playwright/test';

test('home page shows at least one product', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
});
