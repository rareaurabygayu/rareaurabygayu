import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to home page
    await page.goto('/');
    
    // In dev mode, there's a sessionStorage check for the curtain animation.
    // Setting this bypasses the long 10s delay.
    await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
    await page.reload();
  });

  test('should display the main hero section', async ({ page }) => {
    await expect(page.locator('h2', { hasText: 'Timeless Elegance' })).toBeVisible();
    await expect(page.locator('text=Shop Now')).toBeVisible();
  });

  test('should have working navigation links', async ({ page }) => {
    // Click on SHOP navigation link inside the header (not the mobile drawer)
    const shopLink = page.locator('header nav a', { hasText: 'SHOP' });
    await expect(shopLink).toBeVisible();
    
    // We can also verify it exists and has the correct href
    await expect(shopLink).toHaveAttribute('href', '/shop');
  });

  test('should display featured products', async ({ page }) => {
    await expect(page.locator('h3', { hasText: 'Featured Products' })).toBeVisible();
    
    // Verify there are product cards in the marquee
    const productCards = page.locator('.marqueeTrack a');
    await expect(productCards.first()).toBeVisible();
  });
});
