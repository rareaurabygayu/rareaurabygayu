# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.ts >> Home Page >> should have working navigation links
- Location: e2e\home.spec.ts:19:7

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
  3  | test.describe('Home Page', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     // Navigate to home page
  6  |     await page.goto('/');
  7  |     
  8  |     // In dev mode, there's a sessionStorage check for the curtain animation.
  9  |     // Setting this bypasses the long 10s delay.
  10 |     await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
> 11 |     await page.reload();
     |                ^ Error: page.reload: net::ERR_ABORTED; maybe frame was detached?
  12 |   });
  13 | 
  14 |   test('should display the main hero section', async ({ page }) => {
  15 |     await expect(page.locator('h2', { hasText: 'Timeless Elegance' })).toBeVisible();
  16 |     await expect(page.locator('text=Shop Now')).toBeVisible();
  17 |   });
  18 | 
  19 |   test('should have working navigation links', async ({ page }) => {
  20 |     // Click on SHOP navigation link inside the header (not the mobile drawer)
  21 |     const shopLink = page.locator('header nav a', { hasText: 'SHOP' });
  22 |     await expect(shopLink).toBeVisible();
  23 |     
  24 |     // We can also verify it exists and has the correct href
  25 |     await expect(shopLink).toHaveAttribute('href', '/shop');
  26 |   });
  27 | 
  28 |   test('should display featured products', async ({ page }) => {
  29 |     await expect(page.locator('h3', { hasText: 'Featured Products' })).toBeVisible();
  30 |     
  31 |     // Verify there are product cards in the marquee
  32 |     const productCards = page.locator('.marqueeTrack a');
  33 |     await expect(productCards.first()).toBeVisible();
  34 |   });
  35 | });
  36 | 
```