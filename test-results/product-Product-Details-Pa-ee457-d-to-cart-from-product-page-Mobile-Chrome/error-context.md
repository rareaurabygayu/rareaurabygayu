# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product.spec.ts >> Product Details Page >> should add to cart from product page
- Location: e2e\product.spec.ts:27:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.reload: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - waiting for navigation until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Product Details Page', () => {
  4  |   test('should display product details', async ({ page }) => {
  5  |     // Go to shop and click the first product
  6  |     await page.goto('/shop');
  7  |     await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
  8  |     await page.reload();
  9  |     await page.waitForSelector('main a[href^="/products/"]');
  10 |     
  11 |     const firstProduct = page.locator('main a[href^="/products/"]').first();
  12 |     const productTitle = await firstProduct.locator('h3').textContent();
  13 |     
  14 |     // Navigate to product page
  15 |     await firstProduct.click();
  16 |     
  17 |     // Verify product page loads with correct title
  18 |     if (productTitle) {
  19 |       // The product title should be an h1 on the product page
  20 |       await expect(page.locator('h1', { hasText: productTitle })).toBeVisible();
  21 |     }
  22 |     
  23 |     // Verify there is an Add to Cart button on the page (specifically the main one, not related products)
  24 |     await expect(page.locator('.page-module__Nm5nzG__productInfo button', { hasText: 'Add to Cart' }).first()).toBeVisible();
  25 |   });
  26 | 
  27 |   test('should add to cart from product page', async ({ page }) => {
  28 |     await page.goto('/shop');
  29 |     await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
> 30 |     await page.reload();
     |                ^ Error: page.reload: net::ERR_ABORTED; maybe frame was detached?
  31 |     await page.waitForSelector('main a[href^="/products/"]');
  32 |     await page.locator('main a[href^="/products/"]').first().click();
  33 |     
  34 |     // Wait for the Add to Cart button
  35 |     const addBtn = page.locator('.page-module__Nm5nzG__productInfo button', { hasText: 'Add to Cart' }).first();
  36 |     await addBtn.waitFor();
  37 |     await addBtn.click();
  38 |     
  39 |     // Verify Cart opens
  40 |     await expect(page.locator('h2', { hasText: 'Your Cart' })).toBeVisible();
  41 |   });
  42 | });
  43 | 
```