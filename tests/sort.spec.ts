import { test, expect } from '@playwright/test';

test('sorting by price low to high shows the cheapest first', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
  await page.locator('[data-test="sort"]').selectOption({ label: 'Price (Low - High)' });

  const prices = page.locator('[data-test="sorting_completed"] [data-test="product-price"]');
  await expect(prices.first()).toBeVisible();

  const shown = (await prices.allTextContents()).map((text) => Number(text.replace('$', '')));
  expect(shown).toEqual([...shown].sort((a, b) => a - b));
});
