# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.js >> Galaxy test
- Location: example.spec.js:41:5

# Error details

```
Error: page.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#twotabsearchtextbox')

```

# Test source

```ts
  1  | import { test } from '@playwright/test';
  2  | 
  3  | test.describe.configure({ mode: 'parallel' });
  4  | 
  5  | async function searchAndAdd(page, productName) {
  6  |   await page.goto('https://www.amazon.in');
  7  | 
> 8  |   await page.fill('#twotabsearchtextbox', productName);
     |              ^ Error: page.fill: Target page, context or browser has been closed
  9  |   await page.click('#nav-search-submit-button');
  10 | 
  11 |   await page.waitForSelector('.s-main-slot');
  12 | 
  13 |   const firstItem = page.locator('.s-main-slot .s-result-item')
  14 |     .filter({ has: page.locator('.a-price') })
  15 |     .first();
  16 | 
  17 |   const price = await firstItem.locator('.a-price-whole').first().textContent();
  18 |   console.log(`${productName} Price:`, price);
  19 | 
  20 |   // 👉 SAME TAB me open karo
  21 |   await firstItem.locator('h2 a').click();
  22 | 
  23 |   await page.waitForLoadState();
  24 | 
  25 |   // Add to cart (safe wait)
  26 |   const addBtn = page.locator('#add-to-cart-button');
  27 | 
  28 |   if (await addBtn.isVisible({ timeout: 10000 })) {
  29 |     await addBtn.click();
  30 |   } else {
  31 |     console.log('Add to cart button not found');
  32 |   }
  33 | }
  34 | 
  35 | // Test 1
  36 | test('iPhone test', async ({ page }) => {
  37 |   await searchAndAdd(page, 'iPhone');
  38 | });
  39 | 
  40 | // Test 2
  41 | test('Galaxy test', async ({ page }) => {
  42 |   await searchAndAdd(page, 'Samsung Galaxy');
  43 | });
```