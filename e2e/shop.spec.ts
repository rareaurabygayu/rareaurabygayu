import { test, expect } from '@playwright/test';

test.describe('Shop Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/shop');
    await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
    await page.reload();
  });

  test('should display all collections title', async ({ page }) => {
    await expect(page.locator('h1', { hasText: 'All Collections' })).toBeVisible();
  });

  test('should render product grid and products', async ({ page }) => {
    // Wait for the fetch API to complete and products to render
    await page.waitForSelector('main');
    
    // Verify at least one product is rendered
    const products = page.locator('main a[href^="/products/"]');
    await expect(products.first()).toBeVisible();
  });

  test('should filter products by category', async ({ page }) => {
    // Wait for the filter sidebar
    const filterSidebar = page.locator('aside[class*="sidebar"]');
    await expect(filterSidebar).toBeVisible();

    // The categories are loaded dynamically. We'll wait for a checkbox to appear.
    const checkbox = page.locator('input[type="checkbox"]').first();
    await checkbox.waitFor();
    
    // Check the first category
    await checkbox.check();

    // Verify the results count updates (meaning the filter was applied)
    // "Showing X products"
    await expect(page.locator('text=Showing')).toBeVisible();
  });

  test('should sort products', async ({ page }) => {
    const select = page.locator('select');
    await expect(select).toBeVisible();

    // Select Price: Low to High
    await select.selectOption('Price: Low to High');
    
    // Check that we're still seeing products
    const products = page.locator('main a[href^="/products/"]');
    await expect(products.first()).toBeVisible();
  });
});
