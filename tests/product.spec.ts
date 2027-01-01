import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
});

test('plus button raises the quantity to 2', async ({ page }) => {
  await page.locator('a.card', { hasNotText: 'Out of stock' }).first().click();
  await page.locator('[data-test="increase-quantity"]').click();
  await expect(page.locator('[data-test="quantity"]')).toHaveValue('2');
});

test('search for pliers shows results', async ({ page }) => {
  await page.locator('[data-test="search-query"]').fill('Pliers');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page.locator('[data-test="search_completed"] [data-test="product-name"]').first()).toBeVisible();
});

test('sorting by price updates the list', async ({ page }) => {
  await page.locator('[data-test="sort"]').selectOption({ label: 'Price (Low to High)' });
  await expect(page.locator('[data-test="sorting_completed"]')).toBeVisible();
});
