import { test } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

async function searchAndAdd(page, productName) {
  await page.goto('https://www.amazon.in');

  await page.fill('#twotabsearchtextbox', productName);
  await page.click('#nav-search-submit-button');

  await page.waitForSelector('.s-main-slot');

  const firstItem = page.locator('.s-main-slot .s-result-item')
    .filter({ has: page.locator('.a-price') })
    .first();

  const price = await firstItem.locator('.a-price-whole').first().textContent();
  console.log(`${productName} Price:`, price);

  // 👉 SAME TAB me open karo
  await firstItem.locator('h2 a').click();

  await page.waitForLoadState();

  // Add to cart (safe wait)
  const addBtn = page.locator('#add-to-cart-button');

  if (await addBtn.isVisible({ timeout: 10000 })) {
    await addBtn.click();
  } else {
    console.log('Add to cart button not found');
  }
}

// Test 1
test('iPhone test', async ({ page }) => {
  await searchAndAdd(page, 'iPhone');
});

// Test 2
test('Galaxy test', async ({ page }) => {
  await searchAndAdd(page, 'Samsung Galaxy');
});