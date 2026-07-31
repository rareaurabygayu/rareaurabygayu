import { test, expect } from '@playwright/test';

test.describe('Product Details Page', () => {
  test('should display product details', async ({ page }) => {
    // Go to shop and click the first product
    await page.goto('/shop');
    await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
    await page.reload();
    await page.waitForSelector('main a[href^="/products/"]');
    
    const firstProduct = page.locator('main a[href^="/products/"]').first();
    const productTitle = await firstProduct.locator('h3').textContent();
    
    // Navigate to product page
    await firstProduct.click();
    
    // Verify product page loads with correct title
    if (productTitle) {
      // The product title should be an h1 on the product page
      await expect(page.locator('h1', { hasText: productTitle })).toBeVisible();
    }
    
    // Verify there is an Add to Cart button on the page (specifically the main one, not related products)
    await expect(page.locator('.page-module__Nm5nzG__productInfo button', { hasText: 'Add to Cart' }).first()).toBeVisible();
  });

  test('should add to cart from product page', async ({ page }) => {
    await page.goto('/shop');
    await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
    await page.reload();
    await page.waitForSelector('main a[href^="/products/"]');
    await page.locator('main a[href^="/products/"]').first().click();
    
    // Wait for the Add to Cart button
    const addBtn = page.locator('.page-module__Nm5nzG__productInfo button', { hasText: 'Add to Cart' }).first();
    await addBtn.waitFor();
    await addBtn.click();
    
    // Verify Cart opens
    await expect(page.locator('h2', { hasText: 'Your Cart' })).toBeVisible();
  });
});
