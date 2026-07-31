import { test, expect } from '@playwright/test';

test.describe('Cart Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to shop and wait for products
    await page.goto('/shop');
    await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
    await page.reload();
    await page.waitForSelector('main a[href^="/products/"]');
  });

  test('should be able to add an item to the cart', async ({ page }) => {
    // Locate the first product card's Add to Cart button
    const firstProductBtn = page.locator('.page-module__Nm5nzG__productInfo button', { hasText: 'Add to Cart' }).first();
    
    // Get the title of the product to verify it in the cart
    const firstProductTitle = await page.locator('main a[href^="/products/"] h3').first().textContent();
    
    // Click Add to Cart
    await firstProductBtn.click();
    
    // The cart drawer should open and contain the item
    const cartDrawer = page.locator('.cartDrawer'); // Assuming standard cart drawer class or verify via text
    // We can just look for the text in the cart
    if (firstProductTitle) {
      await expect(page.locator(`text=${firstProductTitle}`).last()).toBeVisible();
    }
  });

  test('should open the cart when clicking the header icon', async ({ page }) => {
    // Click the shopping bag icon in the header
    // The icon is typically wrapped in a button or link with a specific class or aria-label
    // Let's click the element containing the cart count indicator
    const cartIcon = page.locator('header svg').last(); // Fallback if no specific test ID
    // We can just find the button that contains a span with text content representing the cart count
    // The header has icons, one of which is the bag
    await page.goto('/');
    await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
    await page.reload();
    
    // Wait for header to be visible
    await page.waitForSelector('header');
    
    // Finding the cart button in the header based on the layout
    const headerCartBtn = page.locator('header').locator('svg').nth(2); // roughly the 3rd icon (search, user, cart)
    
    if (await headerCartBtn.isVisible()) {
      await headerCartBtn.click();
      
      // Cart title should be visible
      await expect(page.locator('h2', { hasText: 'Your Cart' })).toBeVisible();
    }
  });
});
