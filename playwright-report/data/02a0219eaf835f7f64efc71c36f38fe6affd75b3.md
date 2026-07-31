# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> Cart Flow >> should open the cart when clicking the header icon
- Location: e2e\cart.spec.ts:30:7

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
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
  3  | test.describe('Cart Flow', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     // Navigate to shop and wait for products
  6  |     await page.goto('/shop');
  7  |     await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
> 8  |     await page.reload();
     |                ^ Error: page.reload: net::ERR_ABORTED; maybe frame was detached?
  9  |     await page.waitForSelector('main a[href^="/products/"]');
  10 |   });
  11 | 
  12 |   test('should be able to add an item to the cart', async ({ page }) => {
  13 |     // Locate the first product card's Add to Cart button
  14 |     const firstProductBtn = page.locator('.page-module__Nm5nzG__productInfo button', { hasText: 'Add to Cart' }).first();
  15 |     
  16 |     // Get the title of the product to verify it in the cart
  17 |     const firstProductTitle = await page.locator('main a[href^="/products/"] h3').first().textContent();
  18 |     
  19 |     // Click Add to Cart
  20 |     await firstProductBtn.click();
  21 |     
  22 |     // The cart drawer should open and contain the item
  23 |     const cartDrawer = page.locator('.cartDrawer'); // Assuming standard cart drawer class or verify via text
  24 |     // We can just look for the text in the cart
  25 |     if (firstProductTitle) {
  26 |       await expect(page.locator(`text=${firstProductTitle}`).last()).toBeVisible();
  27 |     }
  28 |   });
  29 | 
  30 |   test('should open the cart when clicking the header icon', async ({ page }) => {
  31 |     // Click the shopping bag icon in the header
  32 |     // The icon is typically wrapped in a button or link with a specific class or aria-label
  33 |     // Let's click the element containing the cart count indicator
  34 |     const cartIcon = page.locator('header svg').last(); // Fallback if no specific test ID
  35 |     // We can just find the button that contains a span with text content representing the cart count
  36 |     // The header has icons, one of which is the bag
  37 |     await page.goto('/');
  38 |     await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
  39 |     await page.reload();
  40 |     
  41 |     // Wait for header to be visible
  42 |     await page.waitForSelector('header');
  43 |     
  44 |     // Finding the cart button in the header based on the layout
  45 |     const headerCartBtn = page.locator('header').locator('svg').nth(2); // roughly the 3rd icon (search, user, cart)
  46 |     
  47 |     if (await headerCartBtn.isVisible()) {
  48 |       await headerCartBtn.click();
  49 |       
  50 |       // Cart title should be visible
  51 |       await expect(page.locator('h2', { hasText: 'Your Cart' })).toBeVisible();
  52 |     }
  53 |   });
  54 | });
  55 | 
```