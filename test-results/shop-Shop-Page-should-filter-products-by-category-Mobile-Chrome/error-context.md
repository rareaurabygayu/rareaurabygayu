# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shop.spec.ts >> Shop Page >> should filter products by category
- Location: e2e\shop.spec.ts:23:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[type="checkbox"]').first() to be visible
    52 × locator resolved to hidden <input type="checkbox" class="page-module__Nm5nzG__checkbox"/>

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - banner [ref=f1e2]:
    - generic [ref=f1e5]:
      - generic [ref=f1e6]: 🚚 Free Shipping on orders above ₹999
      - generic [ref=f1e7]: ✦
      - generic [ref=f1e8]: 💎 Anti-Tarnish Guarantee — Shine for Years
      - generic [ref=f1e9]: ✦
      - generic [ref=f1e10]: 🎁 Free Gift Wrapping on Orders above ₹1,499
      - generic [ref=f1e11]: ✦
      - generic [ref=f1e12]: ⭐ 10,000+ Happy Customers Across India
      - generic [ref=f1e13]: ✦
      - generic [ref=f1e14]: 🚚 Free Shipping on orders above ₹999
      - generic [ref=f1e15]: ✦
      - generic [ref=f1e16]: 💎 Anti-Tarnish Guarantee — Shine for Years
      - generic [ref=f1e17]: ✦
      - generic [ref=f1e18]: 🎁 Free Gift Wrapping on Orders above ₹1,499
      - generic [ref=f1e19]: ✦
      - generic [ref=f1e20]: ⭐ 10,000+ Happy Customers Across India
      - generic [ref=f1e21]: ✦
    - generic [ref=f1e22]:
      - button "Open Menu" [ref=f1e24] [cursor=pointer]
      - link [ref=f1e27] [cursor=pointer]:
        - /url: /
        - img "Rare Aura" [ref=f1e28]
      - generic [ref=f1e29]:
        - button "Search" [ref=f1e30] [cursor=pointer]
        - button "Cart" [ref=f1e34] [cursor=pointer]:
          - generic [ref=f1e38]: "0"
  - complementary [ref=f1e39]:
    - button "Close Menu" [ref=f1e40] [cursor=pointer]
    - img "Rare Aura" [ref=f1e45]
    - navigation [ref=f1e46]:
      - list [ref=f1e47]:
        - listitem [ref=f1e48]:
          - link "HOME" [ref=f1e49] [cursor=pointer]:
            - /url: /
        - listitem [ref=f1e50]:
          - link "SHOP" [ref=f1e51] [cursor=pointer]:
            - /url: /shop
        - listitem [ref=f1e52]:
          - link "FEEDS" [ref=f1e53] [cursor=pointer]:
            - /url: /feeds
        - listitem [ref=f1e54]:
          - link "ABOUT US" [ref=f1e55] [cursor=pointer]:
            - /url: /about
        - listitem [ref=f1e56]:
          - link "CONTACT" [ref=f1e57] [cursor=pointer]:
            - /url: /contact
  - main [ref=f1e58]:
    - generic [ref=f1e62]:
      - generic [ref=f1e63]:
        - heading "All Collections" [level=1] [ref=f1e64]
        - paragraph [ref=f1e65]: Discover our complete range of exquisite, anti-tarnish jewelry.
      - generic [ref=f1e66]:
        - complementary [ref=f1e67]:
          - generic [ref=f1e68]:
            - heading "Categories" [level=3] [ref=f1e69]
            - generic [ref=f1e70]:
              - generic [ref=f1e71] [cursor=pointer]:
                - checkbox "Bracelets"
                - generic [ref=f1e73]: Bracelets
              - generic [ref=f1e74] [cursor=pointer]:
                - checkbox "watch"
                - generic [ref=f1e76]: watch
          - generic [ref=f1e77]:
            - heading "Price" [level=3] [ref=f1e78]
            - generic [ref=f1e79]:
              - generic [ref=f1e80] [cursor=pointer]:
                - checkbox "Under ₹1000"
                - generic [ref=f1e82]: Under ₹1000
              - generic [ref=f1e83] [cursor=pointer]:
                - checkbox "₹1000 - ₹2000"
                - generic [ref=f1e85]: ₹1000 - ₹2000
              - generic [ref=f1e86] [cursor=pointer]:
                - checkbox "Over ₹2000"
                - generic [ref=f1e88]: Over ₹2000
        - main [ref=f1e89]:
          - generic [ref=f1e90]:
            - paragraph [ref=f1e91]: Showing 11 products
            - combobox [ref=f1e93] [cursor=pointer]:
              - 'option "Sort: Featured" [selected]'
              - 'option "Price: Low to High"'
              - 'option "Price: High to Low"'
          - generic [ref=f1e94]:
            - link "Wristwear that redefines luxury Bracelets Wristwear that redefines luxury ₹400 Add to Cart" [ref=f1e96] [cursor=pointer]:
              - /url: /products/028fcfff-4e5e-4261-8238-9a7bfb01dc40
              - img "Wristwear that redefines luxury" [ref=f1e98]
              - generic [ref=f1e99]:
                - generic [ref=f1e100]: Bracelets
                - heading "Wristwear that redefines luxury" [level=3] [ref=f1e101]
                - paragraph [ref=f1e102]: ₹400
                - button "Add to Cart" [ref=f1e103]
            - link "Handcrafted elegance for your wrist. Bracelets Handcrafted elegance for your wrist. ₹343 Add to Cart" [ref=f1e105] [cursor=pointer]:
              - /url: /products/c9b4372d-6a8b-4f16-af6a-37134f63be9e
              - img "Handcrafted elegance for your wrist." [ref=f1e107]
              - generic [ref=f1e108]:
                - generic [ref=f1e109]: Bracelets
                - heading "Handcrafted elegance for your wrist." [level=3] [ref=f1e110]
                - paragraph [ref=f1e111]: ₹343
                - button "Add to Cart" [ref=f1e112]
            - link "Women’s clear crystal Bracelet Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive watch Women’s clear crystal Bracelet Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive ₹2,000 Add to Cart" [ref=f1e114] [cursor=pointer]:
              - /url: /products/1bc7f060-0d1f-4631-8856-6e2595d429f6
              - img "Women’s clear crystal Bracelet Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive" [ref=f1e116]
              - generic [ref=f1e117]:
                - generic [ref=f1e118]: watch
                - heading "Women’s clear crystal Bracelet Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive" [level=3] [ref=f1e119]
                - paragraph [ref=f1e120]: ₹2,000
                - button "Add to Cart" [ref=f1e121]
            - link "Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue watch Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue ₹3,199 Add to Cart" [ref=f1e123] [cursor=pointer]:
              - /url: /products/cb2d175e-81fb-48ba-b8ab-fa1b9899dc4b
              - img "Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue" [ref=f1e125]
              - generic [ref=f1e126]:
                - generic [ref=f1e127]: watch
                - heading "Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue" [level=3] [ref=f1e128]
                - paragraph [ref=f1e129]: ₹3,199
                - button "Add to Cart" [ref=f1e130]
            - link "Black Cobra Snake Watch for Women | Stainless Steel Black Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue watch Black Cobra Snake Watch for Women | Stainless Steel Black Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue ₹3,500 Add to Cart" [ref=f1e132] [cursor=pointer]:
              - /url: /products/a60b70f1-3fa1-43ce-90a2-81d75fcc4084
              - img "Black Cobra Snake Watch for Women | Stainless Steel Black Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue" [ref=f1e134]
              - generic [ref=f1e135]:
                - generic [ref=f1e136]: watch
                - heading "Black Cobra Snake Watch for Women | Stainless Steel Black Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue" [level=3] [ref=f1e137]
                - paragraph [ref=f1e138]: ₹3,500
                - button "Add to Cart" [ref=f1e139]
            - link "Silver Cobra Parent Snake Watch for Women | Stainless Steel Silver Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue watch Silver Cobra Parent Snake Watch for Women | Stainless Steel Silver Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue ₹3,500 Add to Cart" [ref=f1e141] [cursor=pointer]:
              - /url: /products/88f50285-3a72-4e6e-bbcd-d58bd9094c4f
              - img "Silver Cobra Parent Snake Watch for Women | Stainless Steel Silver Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue" [ref=f1e143]
              - generic [ref=f1e144]:
                - generic [ref=f1e145]: watch
                - heading "Silver Cobra Parent Snake Watch for Women | Stainless Steel Silver Snake Bracelet | Ladies Wrist Watch | Japanese Quartz Analogue" [level=3] [ref=f1e146]
                - paragraph [ref=f1e147]: ₹3,500
                - button "Add to Cart" [ref=f1e148]
            - link "Dark Silver Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet Wrist Watch | Japanese Quartz Analogue watch Dark Silver Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet Wrist Watch | Japanese Quartz Analogue ₹3,500 Add to Cart" [ref=f1e150] [cursor=pointer]:
              - /url: /products/e2d24264-98f0-49bc-b4e8-803f0fd9e516
              - img "Dark Silver Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet Wrist Watch | Japanese Quartz Analogue" [ref=f1e152]
              - generic [ref=f1e153]:
                - generic [ref=f1e154]: watch
                - heading "Dark Silver Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet Wrist Watch | Japanese Quartz Analogue" [level=3] [ref=f1e155]
                - paragraph [ref=f1e156]: ₹3,500
                - button "Add to Cart" [ref=f1e157]
            - link "Golden Cobra Snake Watch for Women | Stainless Steel Golden Snake Bracelet | Golden Dial Ladies Wrist Watch | Japanese Quartz Analogue watch Golden Cobra Snake Watch for Women | Stainless Steel Golden Snake Bracelet | Golden Dial Ladies Wrist Watch | Japanese Quartz Analogue ₹3,500 Add to Cart" [ref=f1e159] [cursor=pointer]:
              - /url: /products/8214c36a-39f7-4506-9c4b-e11acd505037
              - img "Golden Cobra Snake Watch for Women | Stainless Steel Golden Snake Bracelet | Golden Dial Ladies Wrist Watch | Japanese Quartz Analogue" [ref=f1e161]
              - generic [ref=f1e162]:
                - generic [ref=f1e163]: watch
                - heading "Golden Cobra Snake Watch for Women | Stainless Steel Golden Snake Bracelet | Golden Dial Ladies Wrist Watch | Japanese Quartz Analogue" [level=3] [ref=f1e164]
                - paragraph [ref=f1e165]: ₹3,500
                - button "Add to Cart" [ref=f1e166]
            - link "Golden Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet | Black Dial Ladies Wrist Watch | Japanese Quartz Analogue watch Golden Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet | Black Dial Ladies Wrist Watch | Japanese Quartz Analogue ₹8,996 Add to Cart" [ref=f1e168] [cursor=pointer]:
              - /url: /products/2ebd2206-2414-4a90-b7e4-1d39d5287505
              - img "Golden Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet | Black Dial Ladies Wrist Watch | Japanese Quartz Analogue" [ref=f1e170]
              - generic [ref=f1e171]:
                - generic [ref=f1e172]: watch
                - heading "Golden Cobra Parent Snake Watch for Women | Stainless Steel Snake Bracelet | Black Dial Ladies Wrist Watch | Japanese Quartz Analogue" [level=3] [ref=f1e173]
                - paragraph [ref=f1e174]: ₹8,996
                - button "Add to Cart" [ref=f1e175]
            - link "Women’s Gold Bracelet Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive watch Women’s Gold Bracelet Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive ₹1,700 Add to Cart" [ref=f1e177] [cursor=pointer]:
              - /url: /products/b965c246-4a43-4ba7-ba57-b9a45a01536b
              - img "Women’s Gold Bracelet Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive" [ref=f1e179]
              - generic [ref=f1e180]:
                - generic [ref=f1e181]: watch
                - heading "Women’s Gold Bracelet Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive" [level=3] [ref=f1e182]
                - paragraph [ref=f1e183]: ₹1,700
                - button "Add to Cart" [ref=f1e184]
            - link "Women’s Crystal green Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive watch Women’s Crystal green Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive ₹1,499 Add to Cart" [ref=f1e186] [cursor=pointer]:
              - /url: /products/7f0c336e-252b-4b51-aa66-e4fc7fd77e5a
              - img "Women’s Crystal green Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive" [ref=f1e188]
              - generic [ref=f1e189]:
                - generic [ref=f1e190]: watch
                - heading "Women’s Crystal green Watch | Snake Coil Cuff Style | Crystal Studded Oval Dial | Elegant Jewellery Watch for Women & Girls | Party, Wedding & Festive" [level=3] [ref=f1e191]
                - paragraph [ref=f1e192]: ₹1,499
                - button "Add to Cart" [ref=f1e193]
  - generic [ref=f1e194]:
    - generic [ref=f1e195]:
      - heading "Your Cart (0)" [level=2] [ref=f1e196]
      - button [ref=f1e197] [cursor=pointer]
    - generic [ref=f1e202]:
      - paragraph [ref=f1e203]: Your cart is empty.
      - button "Continue Shopping" [ref=f1e204] [cursor=pointer]
  - button "Unmute music" [ref=f1e205] [cursor=pointer]
  - button "Open sales assistant chat" [ref=f1e211] [cursor=pointer]
  - contentinfo [ref=f1e215]:
    - generic [ref=f1e217]:
      - generic [ref=f1e218]:
        - img "Rare Aura" [ref=f1e219]
        - paragraph [ref=f1e220]: Your one-stop destination for exquisite pearls and jewelry.
        - generic [ref=f1e221]:
          - link "Facebook" [ref=f1e222] [cursor=pointer]:
            - /url: "#"
          - link "Instagram" [ref=f1e225] [cursor=pointer]:
            - /url: "#"
          - link "Twitter" [ref=f1e229] [cursor=pointer]:
            - /url: "#"
      - generic [ref=f1e232]:
        - heading "Quick Links" [level=4] [ref=f1e233]
        - list [ref=f1e234]:
          - listitem [ref=f1e235]:
            - link "Shop All" [ref=f1e236] [cursor=pointer]:
              - /url: /shop
          - listitem [ref=f1e237]:
            - link "About Us" [ref=f1e238] [cursor=pointer]:
              - /url: /about
          - listitem [ref=f1e239]:
            - link "Contact" [ref=f1e240] [cursor=pointer]:
              - /url: /contact
          - listitem [ref=f1e241]:
            - link "FAQ" [ref=f1e242] [cursor=pointer]:
              - /url: /faq
          - listitem [ref=f1e243]:
            - link "Admin Dashboard" [ref=f1e244] [cursor=pointer]:
              - /url: /admin
      - generic [ref=f1e245]:
        - heading "Policies" [level=4] [ref=f1e246]
        - list [ref=f1e247]:
          - listitem [ref=f1e248]:
            - link "Privacy Policy" [ref=f1e249] [cursor=pointer]:
              - /url: /privacy
          - listitem [ref=f1e250]:
            - link "Terms of Service" [ref=f1e251] [cursor=pointer]:
              - /url: /terms
          - listitem [ref=f1e252]:
            - link "Refund Policy" [ref=f1e253] [cursor=pointer]:
              - /url: /refund
          - listitem [ref=f1e254]:
            - link "Shipping Policy" [ref=f1e255] [cursor=pointer]:
              - /url: /shipping
      - generic [ref=f1e256]:
        - heading "Newsletter" [level=4] [ref=f1e257]
        - paragraph [ref=f1e258]: Subscribe to receive updates, access to exclusive deals, and more.
        - generic [ref=f1e259]:
          - textbox "Enter your email address" [ref=f1e260]
          - button "Subscribe" [ref=f1e261] [cursor=pointer]
    - paragraph [ref=f1e264]: © 2026 Rare Aura. All rights reserved.
  - navigation [ref=f1e265]:
    - generic [ref=f1e266]:
      - link [ref=f1e267] [cursor=pointer]:
        - /url: /
      - link "SHOP" [ref=f1e272] [cursor=pointer]:
        - /url: /shop
      - link [ref=f1e281] [cursor=pointer]:
        - /url: /feeds
      - link [ref=f1e286] [cursor=pointer]:
        - /url: /about
      - link [ref=f1e290] [cursor=pointer]:
        - /url: /contact
  - button "Open Next.js Dev Tools" [ref=f1e299] [cursor=pointer]
  - alert [ref=f1e303]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Shop Page', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/shop');
  6  |     await page.evaluate(() => sessionStorage.setItem('rareAuraReady', '1'));
  7  |     await page.reload();
  8  |   });
  9  | 
  10 |   test('should display all collections title', async ({ page }) => {
  11 |     await expect(page.locator('h1', { hasText: 'All Collections' })).toBeVisible();
  12 |   });
  13 | 
  14 |   test('should render product grid and products', async ({ page }) => {
  15 |     // Wait for the fetch API to complete and products to render
  16 |     await page.waitForSelector('main');
  17 |     
  18 |     // Verify at least one product is rendered
  19 |     const products = page.locator('main a[href^="/products/"]');
  20 |     await expect(products.first()).toBeVisible();
  21 |   });
  22 | 
  23 |   test('should filter products by category', async ({ page }) => {
  24 |     // Wait for the filter sidebar
  25 |     const filterSidebar = page.locator('aside[class*="sidebar"]');
  26 |     await expect(filterSidebar).toBeVisible();
  27 | 
  28 |     // The categories are loaded dynamically. We'll wait for a checkbox to appear.
  29 |     const checkbox = page.locator('input[type="checkbox"]').first();
> 30 |     await checkbox.waitFor();
     |                    ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  31 |     
  32 |     // Check the first category
  33 |     await checkbox.check();
  34 | 
  35 |     // Verify the results count updates (meaning the filter was applied)
  36 |     // "Showing X products"
  37 |     await expect(page.locator('text=Showing')).toBeVisible();
  38 |   });
  39 | 
  40 |   test('should sort products', async ({ page }) => {
  41 |     const select = page.locator('select');
  42 |     await expect(select).toBeVisible();
  43 | 
  44 |     // Select Price: Low to High
  45 |     await select.selectOption('Price: Low to High');
  46 |     
  47 |     // Check that we're still seeing products
  48 |     const products = page.locator('main a[href^="/products/"]');
  49 |     await expect(products.first()).toBeVisible();
  50 |   });
  51 | });
  52 | 
```