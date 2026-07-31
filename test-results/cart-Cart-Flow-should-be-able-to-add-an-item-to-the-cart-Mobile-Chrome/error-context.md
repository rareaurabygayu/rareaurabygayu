# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> Cart Flow >> should be able to add an item to the cart
- Location: e2e\cart.spec.ts:12:7

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.reload: Test timeout of 30000ms exceeded.
Call log:
  - waiting for navigation until "load"
    - navigated to "http://localhost:3001/shop"

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - generic [ref=f1e4]:
    - img "Rare Aura" [ref=f1e6]
    - paragraph [ref=f1e9]: Timeless Elegance Awaits
    - button "✦ Start the Experience ✦" [ref=f1e11] [cursor=pointer]
    - paragraph [ref=f1e14]: With ambient music · Best with headphones
  - banner [ref=f1e15]:
    - generic [ref=f1e18]:
      - generic [ref=f1e19]: 🚚 Free Shipping on orders above ₹999
      - generic [ref=f1e20]: ✦
      - generic [ref=f1e21]: 💎 Anti-Tarnish Guarantee — Shine for Years
      - generic [ref=f1e22]: ✦
      - generic [ref=f1e23]: 🎁 Free Gift Wrapping on Orders above ₹1,499
      - generic [ref=f1e24]: ✦
      - generic [ref=f1e25]: ⭐ 10,000+ Happy Customers Across India
      - generic [ref=f1e26]: ✦
      - generic [ref=f1e27]: 🚚 Free Shipping on orders above ₹999
      - generic [ref=f1e28]: ✦
      - generic [ref=f1e29]: 💎 Anti-Tarnish Guarantee — Shine for Years
      - generic [ref=f1e30]: ✦
      - generic [ref=f1e31]: 🎁 Free Gift Wrapping on Orders above ₹1,499
      - generic [ref=f1e32]: ✦
      - generic [ref=f1e33]: ⭐ 10,000+ Happy Customers Across India
      - generic [ref=f1e34]: ✦
    - generic [ref=f1e35]:
      - button "Open Menu" [ref=f1e37] [cursor=pointer]
      - link [ref=f1e40] [cursor=pointer]:
        - /url: /
        - img "Rare Aura" [ref=f1e41]
      - generic [ref=f1e42]:
        - button "Search" [ref=f1e43] [cursor=pointer]
        - button "Cart" [ref=f1e47] [cursor=pointer]:
          - generic [ref=f1e51]: "0"
  - complementary [ref=f1e52]:
    - button "Close Menu" [ref=f1e53] [cursor=pointer]
    - img "Rare Aura" [ref=f1e58]
    - navigation [ref=f1e59]:
      - list [ref=f1e60]:
        - listitem [ref=f1e61]:
          - link "HOME" [ref=f1e62] [cursor=pointer]:
            - /url: /
        - listitem [ref=f1e63]:
          - link "SHOP" [ref=f1e64] [cursor=pointer]:
            - /url: /shop
        - listitem [ref=f1e65]:
          - link "FEEDS" [ref=f1e66] [cursor=pointer]:
            - /url: /feeds
        - listitem [ref=f1e67]:
          - link "ABOUT US" [ref=f1e68] [cursor=pointer]:
            - /url: /about
        - listitem [ref=f1e69]:
          - link "CONTACT" [ref=f1e70] [cursor=pointer]:
            - /url: /contact
  - main [ref=f1e71]:
    - generic [ref=f1e75]:
      - generic [ref=f1e76]:
        - heading "All Collections" [level=1] [ref=f1e77]
        - paragraph [ref=f1e78]: Discover our complete range of exquisite, anti-tarnish jewelry.
      - generic [ref=f1e79]:
        - complementary [ref=f1e80]:
          - generic [ref=f1e81]:
            - heading "Categories" [level=3] [ref=f1e82]
            - generic [ref=f1e83]:
              - generic [ref=f1e84] [cursor=pointer]:
                - checkbox "Necklaces"
                - generic [ref=f1e86]: Necklaces
              - generic [ref=f1e87] [cursor=pointer]:
                - checkbox "Earrings"
                - generic [ref=f1e89]: Earrings
              - generic [ref=f1e90] [cursor=pointer]:
                - checkbox "Bracelets"
                - generic [ref=f1e92]: Bracelets
              - generic [ref=f1e93] [cursor=pointer]:
                - checkbox "Value Sets"
                - generic [ref=f1e95]: Value Sets
              - generic [ref=f1e96] [cursor=pointer]:
                - checkbox "Rings"
                - generic [ref=f1e98]: Rings
          - generic [ref=f1e99]:
            - heading "Price" [level=3] [ref=f1e100]
            - generic [ref=f1e101]:
              - generic [ref=f1e102] [cursor=pointer]:
                - checkbox "Under ₹1000"
                - generic [ref=f1e104]: Under ₹1000
              - generic [ref=f1e105] [cursor=pointer]:
                - checkbox "₹1000 - ₹2000"
                - generic [ref=f1e107]: ₹1000 - ₹2000
              - generic [ref=f1e108] [cursor=pointer]:
                - checkbox "Over ₹2000"
                - generic [ref=f1e110]: Over ₹2000
        - main [ref=f1e111]:
          - generic [ref=f1e112]:
            - paragraph [ref=f1e113]: Showing 8 products
            - combobox [ref=f1e115] [cursor=pointer]:
              - 'option "Sort: Featured" [selected]'
              - 'option "Price: Low to High"'
              - 'option "Price: High to Low"'
          - generic [ref=f1e116]:
            - link "Classic Pearl Necklace Necklaces Classic Pearl Necklace ₹999 Add to Cart" [ref=f1e118] [cursor=pointer]:
              - /url: /products/1
              - img "Classic Pearl Necklace" [ref=f1e120]
              - generic [ref=f1e121]:
                - generic [ref=f1e122]: Necklaces
                - heading "Classic Pearl Necklace" [level=3] [ref=f1e123]
                - paragraph [ref=f1e124]: ₹999
                - button "Add to Cart" [ref=f1e125]
            - link "Elegant Drop Earrings Earrings Elegant Drop Earrings ₹1,299 Add to Cart" [ref=f1e127] [cursor=pointer]:
              - /url: /products/2
              - img "Elegant Drop Earrings" [ref=f1e129]
              - generic [ref=f1e130]:
                - generic [ref=f1e131]: Earrings
                - heading "Elegant Drop Earrings" [level=3] [ref=f1e132]
                - paragraph [ref=f1e133]: ₹1,299
                - button "Add to Cart" [ref=f1e134]
            - link "Vintage Pearl Bracelet Bracelets Vintage Pearl Bracelet ₹1,899 Add to Cart" [ref=f1e136] [cursor=pointer]:
              - /url: /products/3
              - img "Vintage Pearl Bracelet" [ref=f1e138]
              - generic [ref=f1e139]:
                - generic [ref=f1e140]: Bracelets
                - heading "Vintage Pearl Bracelet" [level=3] [ref=f1e141]
                - paragraph [ref=f1e142]: ₹1,899
                - button "Add to Cart" [ref=f1e143]
            - link "Royal Kundan Set Value Sets Royal Kundan Set ₹4,999 Add to Cart" [ref=f1e145] [cursor=pointer]:
              - /url: /products/4
              - img "Royal Kundan Set" [ref=f1e147]
              - generic [ref=f1e148]:
                - generic [ref=f1e149]: Value Sets
                - heading "Royal Kundan Set" [level=3] [ref=f1e150]
                - paragraph [ref=f1e151]: ₹4,999
                - button "Add to Cart" [ref=f1e152]
            - link "Dainty 18K Beaded Necklace Necklaces Dainty 18K Beaded Necklace ₹799 Add to Cart" [ref=f1e154] [cursor=pointer]:
              - /url: /products/5
              - img "Dainty 18K Beaded Necklace" [ref=f1e156]
              - generic [ref=f1e157]:
                - generic [ref=f1e158]: Necklaces
                - heading "Dainty 18K Beaded Necklace" [level=3] [ref=f1e159]
                - paragraph [ref=f1e160]: ₹799
                - button "Add to Cart" [ref=f1e161]
            - link "Classic Gold Chain Necklaces Classic Gold Chain ₹899 Add to Cart" [ref=f1e163] [cursor=pointer]:
              - /url: /products/6
              - img "Classic Gold Chain" [ref=f1e165]
              - generic [ref=f1e166]:
                - generic [ref=f1e167]: Necklaces
                - heading "Classic Gold Chain" [level=3] [ref=f1e168]
                - paragraph [ref=f1e169]: ₹899
                - button "Add to Cart" [ref=f1e170]
            - link "Adjustable Golden Heart Ring Rings Adjustable Golden Heart Ring ₹799 Add to Cart" [ref=f1e172] [cursor=pointer]:
              - /url: /products/7
              - img "Adjustable Golden Heart Ring" [ref=f1e174]
              - generic [ref=f1e175]:
                - generic [ref=f1e176]: Rings
                - heading "Adjustable Golden Heart Ring" [level=3] [ref=f1e177]
                - paragraph [ref=f1e178]: ₹799
                - button "Add to Cart" [ref=f1e179]
            - link "Ocean Pearl Drop Earrings Earrings Ocean Pearl Drop Earrings ₹1,499 Add to Cart" [ref=f1e181] [cursor=pointer]:
              - /url: /products/8
              - img "Ocean Pearl Drop Earrings" [ref=f1e183]
              - generic [ref=f1e184]:
                - generic [ref=f1e185]: Earrings
                - heading "Ocean Pearl Drop Earrings" [level=3] [ref=f1e186]
                - paragraph [ref=f1e187]: ₹1,499
                - button "Add to Cart" [ref=f1e188]
  - generic [ref=f1e189]:
    - generic [ref=f1e190]:
      - heading "Your Cart (0)" [level=2] [ref=f1e191]
      - button [ref=f1e192] [cursor=pointer]
    - generic [ref=f1e197]:
      - paragraph [ref=f1e198]: Your cart is empty.
      - button "Continue Shopping" [ref=f1e199] [cursor=pointer]
  - button "Unmute music" [ref=f1e200] [cursor=pointer]
  - button "Open sales assistant chat" [ref=f1e206] [cursor=pointer]
  - contentinfo [ref=f1e210]:
    - generic [ref=f1e212]:
      - generic [ref=f1e213]:
        - img "Rare Aura" [ref=f1e214]
        - paragraph [ref=f1e215]: Your one-stop destination for exquisite pearls and jewelry.
        - generic [ref=f1e216]:
          - link "Facebook" [ref=f1e217] [cursor=pointer]:
            - /url: "#"
          - link "Instagram" [ref=f1e220] [cursor=pointer]:
            - /url: "#"
          - link "Twitter" [ref=f1e224] [cursor=pointer]:
            - /url: "#"
      - generic [ref=f1e227]:
        - heading "Quick Links" [level=4] [ref=f1e228]
        - list [ref=f1e229]:
          - listitem [ref=f1e230]:
            - link "Shop All" [ref=f1e231] [cursor=pointer]:
              - /url: /shop
          - listitem [ref=f1e232]:
            - link "About Us" [ref=f1e233] [cursor=pointer]:
              - /url: /about
          - listitem [ref=f1e234]:
            - link "Contact" [ref=f1e235] [cursor=pointer]:
              - /url: /contact
          - listitem [ref=f1e236]:
            - link "FAQ" [ref=f1e237] [cursor=pointer]:
              - /url: /faq
          - listitem [ref=f1e238]:
            - link "Admin Dashboard" [ref=f1e239] [cursor=pointer]:
              - /url: /admin
      - generic [ref=f1e240]:
        - heading "Policies" [level=4] [ref=f1e241]
        - list [ref=f1e242]:
          - listitem [ref=f1e243]:
            - link "Privacy Policy" [ref=f1e244] [cursor=pointer]:
              - /url: /privacy
          - listitem [ref=f1e245]:
            - link "Terms of Service" [ref=f1e246] [cursor=pointer]:
              - /url: /terms
          - listitem [ref=f1e247]:
            - link "Refund Policy" [ref=f1e248] [cursor=pointer]:
              - /url: /refund
          - listitem [ref=f1e249]:
            - link "Shipping Policy" [ref=f1e250] [cursor=pointer]:
              - /url: /shipping
      - generic [ref=f1e251]:
        - heading "Newsletter" [level=4] [ref=f1e252]
        - paragraph [ref=f1e253]: Subscribe to receive updates, access to exclusive deals, and more.
        - generic [ref=f1e254]:
          - textbox "Enter your email address" [ref=f1e255]
          - button "Subscribe" [ref=f1e256] [cursor=pointer]
    - paragraph [ref=f1e259]: © 2026 Rare Aura. All rights reserved.
  - navigation [ref=f1e260]:
    - generic [ref=f1e261]:
      - link [ref=f1e262] [cursor=pointer]:
        - /url: /
      - link "SHOP" [ref=f1e267] [cursor=pointer]:
        - /url: /shop
      - link [ref=f1e276] [cursor=pointer]:
        - /url: /feeds
      - link [ref=f1e281] [cursor=pointer]:
        - /url: /about
      - link [ref=f1e285] [cursor=pointer]:
        - /url: /contact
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
     |                ^ Error: page.reload: Test timeout of 30000ms exceeded.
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