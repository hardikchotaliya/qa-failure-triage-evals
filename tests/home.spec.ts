import { test, expect } from '@playwright/test';

test('home page shows at least one product', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com');
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
});
