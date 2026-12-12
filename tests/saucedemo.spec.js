// Executes the test cases from tests/cases.js against https://www.saucedemo.com
//
// How each test works:
//   1. do the steps
//   2. record what ACTUALLY happened (record())  -> saved even if the test fails
//   3. take a full-page screenshot as evidence   -> evidence/TC-XX.png
//   4. assert the EXPECTED result                -> pass / fail
// Recording before asserting means a failed test still shows the real behaviour,
// which is what you need to write a bug report.

const { test, expect } = require('@playwright/test');
const cases = require('./cases');

// Public demo password, printed on the SauceDemo login page for everyone.
const PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';

const byId = Object.fromEntries(cases.map((c) => [c.id, c]));

// Defines a test from the case list, so the title and expected result always match the docs.
function tc(id, fn) {
  const c = byId[id];
  test(`${c.id} | ${c.area} | ${c.title}`, { annotation: { type: 'expected', description: c.expected } }, fn);
}

// Saves the actual result + a screenshot for the current test.
async function record(page, actual) {
  const info = test.info();
  const id = info.title.split(' ')[0];
  const shot = `evidence/${id}.png`;
  info.annotations.push({ type: 'actual', description: actual });
  await page.screenshot({ path: shot, fullPage: true });
  info.annotations.push({ type: 'screenshot', description: shot });
}

// ---------- small reusable helpers ----------
async function login(page, user = 'standard_user', password = PASSWORD) {
  await page.goto('/');
  await page.getByTestId('username').fill(user);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

const errorText = (page) => page.getByTestId('error').innerText({ timeout: 3000 });
const badge = (page) => page.getByTestId('shopping-cart-badge');

async function badgeText(page) {
  return (await badge(page).count()) ? (await badge(page).innerText()).trim() : '(no badge)';
}

// Clicks "Add to cart" on the product card with this name (works whatever the button's id is).
async function addToCart(page, name) {
  await page.getByTestId('inventory-item').filter({ hasText: name })
    .getByRole('button', { name: 'Add to cart' }).click();
}

async function productNames(page) {
  return (await page.getByTestId('inventory-item-name').allInnerTexts()).map((s) => s.trim());
}

async function productPrices(page) {
  return (await page.getByTestId('inventory-item-price').allInnerTexts()).map((s) => Number(s.replace('$', '')));
}

const money = (text) => Number(String(text).match(/\$([\d.]+)/)[1]);

async function goToCheckoutInfo(page) {
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
}

async function fillInfo(page, first, last, zip) {
  await page.getByTestId('firstName').fill(first);
  await page.getByTestId('lastName').fill(last);
  await page.getByTestId('postalCode').fill(zip);
  await page.getByTestId('continue').click();
}

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';
const BOLT_TSHIRT = 'Sauce Labs Bolt T-Shirt';

// =====================================================================
// LOGIN
// =====================================================================
tc('TC-01', async ({ page }) => {
  await login(page);
  const title = await page.getByTestId('title').innerText().catch(() => '(no title)');
  await record(page, `URL: ${page.url()} · title: "${title}"`);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  expect(title).toBe('Products');
});

tc('TC-02', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('login-button').click();
  const msg = await errorText(page);
  await record(page, `Error shown: "${msg}" · URL: ${page.url()}`);
  expect(msg).toBe('Epic sadface: Username is required');
});

tc('TC-03', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('login-button').click();
  const msg = await errorText(page);
  await record(page, `Error shown: "${msg}"`);
  expect(msg).toBe('Epic sadface: Password is required');
});

tc('TC-04', async ({ page }) => {
  await login(page, 'standard_user', 'wrong_password');
  const msg = await errorText(page);
  await record(page, `Error shown: "${msg}"`);
  expect(msg).toBe('Epic sadface: Username and password do not match any user in this service');
});

tc('TC-05', async ({ page }) => {
  await login(page, 'locked_out_user');
  const msg = await errorText(page);
  await record(page, `Error shown: "${msg}" · URL: ${page.url()}`);
  expect(msg).toBe('Epic sadface: Sorry, this user has been locked out.');
  await expect(page).not.toHaveURL(/inventory/);
});

tc('TC-06', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('login-button').click();
  await page.getByTestId('error-button').click();
  const stillVisible = await page.getByTestId('error').count();
  await record(page, stillVisible ? 'Error message still visible after clicking X' : 'Error message removed after clicking X');
  expect(stillVisible).toBe(0);
});

tc('TC-07', async ({ page }) => {
  await page.goto('/inventory.html');
  const msg = await errorText(page).catch(() => '(no error shown)');
  await record(page, `URL: ${page.url()} · message: "${msg}"`);
  expect(msg).toBe("Epic sadface: You can only access '/inventory.html' when you are logged in.");
});

tc('TC-08', async ({ page }) => {
  await login(page);
  await page.locator('#react-burger-menu-btn').click();
  await page.getByTestId('logout-sidebar-link').click();
  const afterLogout = page.url();
  await page.goto('/inventory.html');
  const msg = await errorText(page).catch(() => '(no error shown)');
  await record(page, `After logout: ${afterLogout} · re-opening /inventory.html gave: ${page.url()} with "${msg}"`);
  expect(afterLogout).toMatch(/saucedemo\.com\/$/);
  expect(msg).toContain('when you are logged in');
});

// =====================================================================
// PRODUCTS
// =====================================================================
tc('TC-09', async ({ page }) => {
  await login(page);
  const cards = page.getByTestId('inventory-item');
  await cards.first().waitFor(); // wait for the list to render before counting
  const n = await cards.count();
  const problems = [];
  for (let i = 0; i < n; i++) {
    const card = cards.nth(i);
    const name = (await card.getByTestId('inventory-item-name').innerText()).trim();
    const desc = (await card.getByTestId('inventory-item-desc').innerText()).trim();
    const price = (await card.getByTestId('inventory-item-price').innerText()).trim();
    const img = await card.locator('img').count();
    const btn = await card.getByRole('button', { name: 'Add to cart' }).count();
    if (!name || !desc || !/^\$\d+\.\d{2}$/.test(price) || !img || !btn) {
      problems.push(`${name || '(no name)'}: desc=${!!desc} price="${price}" img=${img} button=${btn}`);
    }
  }
  await record(page, `${n} product cards checked. ${problems.length ? 'Problems: ' + problems.join('; ') : 'All complete.'}`);
  expect(n).toBeGreaterThan(0);
  expect(problems).toEqual([]);
});

tc('TC-10', async ({ page }) => {
  await login(page);
  const names = await productNames(page);
  await record(page, `Order shown: ${names.join(' | ')}`);
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
});

tc('TC-11', async ({ page }) => {
  await login(page);
  await page.getByTestId('product-sort-container').selectOption('za');
  const names = await productNames(page);
  await record(page, `Order shown: ${names.join(' | ')}`);
  expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
});

tc('TC-12', async ({ page }) => {
  await login(page);
  await page.getByTestId('product-sort-container').selectOption('lohi');
  const prices = await productPrices(page);
  await record(page, `Prices shown: ${prices.join(', ')}`);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

tc('TC-13', async ({ page }) => {
  await login(page);
  await page.getByTestId('product-sort-container').selectOption('hilo');
  const prices = await productPrices(page);
  await record(page, `Prices shown: ${prices.join(', ')}`);
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

tc('TC-14', async ({ page }) => {
  await login(page);
  const listName = (await productNames(page))[0];
  const listPrice = (await page.getByTestId('inventory-item-price').first().innerText()).trim();
  await page.getByTestId('inventory-item-name').first().click();
  const detailName = (await page.getByTestId('inventory-item-name').innerText()).trim();
  const detailPrice = (await page.getByTestId('inventory-item-price').innerText()).trim();
  await record(page, `Listing: "${listName}" ${listPrice} · Detail: "${detailName}" ${detailPrice}`);
  expect(detailName).toBe(listName);
  expect(detailPrice).toBe(listPrice);
  await page.getByTestId('back-to-products').click();
  await expect(page).toHaveURL(/\/inventory\.html$/);
});

// =====================================================================
// CART
// =====================================================================
tc('TC-15', async ({ page }) => {
  await login(page);
  await addToCart(page, BACKPACK);
  const btn = await page.getByTestId('inventory-item').filter({ hasText: BACKPACK }).locator('button').innerText();
  const b = await badgeText(page);
  await record(page, `Badge: ${b} · button now says "${btn}"`);
  expect(b).toBe('1');
  expect(btn).toBe('Remove');
});

tc('TC-16', async ({ page }) => {
  await login(page);
  for (const p of [BACKPACK, BIKE_LIGHT, BOLT_TSHIRT]) await addToCart(page, p);
  const b = await badgeText(page);
  await page.getByTestId('shopping-cart-link').click();
  const names = await productNames(page);
  const qty = await page.getByTestId('item-quantity').allInnerTexts();
  await record(page, `Badge: ${b} · cart lists: ${names.join(' | ')} · quantities: ${qty.join(', ')}`);
  expect(b).toBe('3');
  expect(names.sort()).toEqual([BACKPACK, BIKE_LIGHT, BOLT_TSHIRT].sort());
  expect(qty.every((q) => q.trim() === '1')).toBe(true);
});

tc('TC-17', async ({ page }) => {
  await login(page);
  for (const p of [BACKPACK, BIKE_LIGHT, BOLT_TSHIRT]) await addToCart(page, p);
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('inventory-item').filter({ hasText: BIKE_LIGHT }).getByRole('button', { name: 'Remove' }).click();
  const names = await productNames(page);
  const b = await badgeText(page);
  await record(page, `After removing Bike Light — cart: ${names.join(' | ')} · badge: ${b}`);
  expect(names).not.toContain(BIKE_LIGHT);
  expect(b).toBe('2');
});

tc('TC-18', async ({ page }) => {
  await login(page);
  await addToCart(page, BACKPACK);
  await page.reload();
  const b = await badgeText(page);
  await record(page, `Badge after reload: ${b}`);
  expect(b).toBe('1');
});

// =====================================================================
// CHECKOUT
// =====================================================================
async function toInfoStepWithOneItem(page, user) {
  await login(page, user);
  await addToCart(page, BACKPACK);
  await goToCheckoutInfo(page);
}

tc('TC-19', async ({ page }) => {
  await toInfoStepWithOneItem(page);
  await fillInfo(page, '', 'Tester', '462001');
  const msg = await errorText(page).catch(() => '(no error shown)');
  await record(page, `Message: "${msg}" · URL: ${page.url()}`);
  expect(msg).toBe('Error: First Name is required');
});

tc('TC-20', async ({ page }) => {
  await toInfoStepWithOneItem(page);
  await fillInfo(page, 'Abu', '', '462001');
  const msg = await errorText(page).catch(() => '(no error shown)');
  await record(page, `Message: "${msg}" · URL: ${page.url()}`);
  expect(msg).toBe('Error: Last Name is required');
});

tc('TC-21', async ({ page }) => {
  await toInfoStepWithOneItem(page);
  await fillInfo(page, 'Abu', 'Tester', '');
  const msg = await errorText(page).catch(() => '(no error shown)');
  await record(page, `Message: "${msg}" · URL: ${page.url()}`);
  expect(msg).toBe('Error: Postal Code is required');
});

tc('TC-22', async ({ page }) => {
  await login(page);
  await addToCart(page, BACKPACK);
  await addToCart(page, BOLT_TSHIRT);
  await goToCheckoutInfo(page);
  await fillInfo(page, 'Abu', 'Tester', '462001');
  const prices = await productPrices(page);
  const itemTotal = money(await page.getByTestId('subtotal-label').innerText());
  const tax = money(await page.getByTestId('tax-label').innerText());
  const total = money(await page.getByTestId('total-label').innerText());
  const sum = Math.round(prices.reduce((a, b) => a + b, 0) * 100) / 100;
  const expectedTotal = Math.round((itemTotal + tax) * 100) / 100;
  await record(page, `Item prices ${prices.join(' + ')} = ${sum} · shown Item total ${itemTotal}, Tax ${tax}, Total ${total} (expected ${expectedTotal})`);
  expect(itemTotal).toBe(sum);
  expect(total).toBe(expectedTotal);
});

tc('TC-23', async ({ page }) => {
  await toInfoStepWithOneItem(page);
  await fillInfo(page, 'Abu', 'Tester', '462001');
  await page.getByTestId('finish').click();
  const header = await page.getByTestId('complete-header').innerText({ timeout: 5000 }).catch(() => '(no confirmation)');
  const b = await badgeText(page);
  await record(page, `Confirmation: "${header}" · badge: ${b} · URL: ${page.url()}`);
  expect(header).toBe('Thank you for your order!');
  expect(b).toBe('(no badge)');
});

tc('TC-24', async ({ page }) => {
  await toInfoStepWithOneItem(page);
  await fillInfo(page, 'Abu', 'Tester', '462001');
  await page.getByTestId('cancel').click();
  const b = await badgeText(page);
  await record(page, `After Cancel: URL ${page.url()} · badge: ${b}`);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  expect(b).toBe('1');
});

// =====================================================================
// EDGE CASES
// =====================================================================
tc('TC-25', async ({ page }) => {
  await login(page);
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  const reachedInfo = /checkout-step-one/.test(page.url());
  let outcome = `Checkout button ${reachedInfo ? 'allowed' : 'did not allow'} moving on with an empty cart`;
  if (reachedInfo) {
    await fillInfo(page, 'Abu', 'Tester', '462001');
    const itemTotal = await page.getByTestId('subtotal-label').innerText().catch(() => '?');
    await page.getByTestId('finish').click();
    const header = await page.getByTestId('complete-header').innerText({ timeout: 5000 }).catch(() => '(no confirmation)');
    outcome += ` · overview showed "${itemTotal}" · after Finish: "${header}"`;
  }
  await record(page, outcome);
  await expect(page.getByTestId('complete-header')).toHaveCount(0);
});

tc('TC-26', async ({ page }) => {
  await toInfoStepWithOneItem(page);
  await fillInfo(page, '   ', '   ', '   ');
  const msg = await errorText(page).catch(() => '(no error shown)');
  await record(page, `URL after Continue: ${page.url()} · message: "${msg}"`);
  await expect(page).toHaveURL(/checkout-step-one/);
});

tc('TC-27', async ({ page }) => {
  const dialogs = [];
  page.on('dialog', async (d) => { dialogs.push(d.message()); await d.dismiss(); });
  await toInfoStepWithOneItem(page);
  await fillInfo(page, '<script>alert(1)</script>', '<img src=x onerror=alert(1)>', '12345');
  await page.getByTestId('finish').click().catch(() => {});
  await page.waitForTimeout(1000);
  await record(page, `Dialogs seen: ${dialogs.length ? dialogs.join(', ') : 'none'} · final URL: ${page.url()}`);
  expect(dialogs).toEqual([]);
});

// =====================================================================
// CROSS-USER REGRESSION
// =====================================================================
tc('TC-28', async ({ page }) => {
  await login(page, 'problem_user');
  const srcs = await page.getByTestId('inventory-item').locator('img').evaluateAll((imgs) => imgs.map((i) => i.getAttribute('src')));
  const unique = new Set(srcs).size;
  await page.getByTestId('product-sort-container').selectOption('za');
  const names = await productNames(page);
  const sorted = JSON.stringify(names) === JSON.stringify([...names].sort((a, b) => b.localeCompare(a)));
  await record(page, `${srcs.length} images, ${unique} different · after Z to A: ${names.join(' | ')} (${sorted ? 'sorted' : 'NOT sorted'})`);
  expect.soft(unique, 'every product should have its own image').toBe(srcs.length);
  expect(sorted, 'Z to A sort should work').toBe(true);
});

tc('TC-29', async ({ page }) => {
  const steps = [];
  try {
    await login(page, 'error_user');
    steps.push('logged in');
    await addToCart(page, BACKPACK);
    steps.push(`added item (badge ${await badgeText(page)})`);
    await goToCheckoutInfo(page);
    steps.push('opened checkout');
    await fillInfo(page, 'Abu', 'Tester', '462001');
    const err = await page.getByTestId('error').count() ? await errorText(page) : '';
    steps.push(`submitted info → ${page.url().split('/').pop()}${err ? ` (error: "${err}")` : ''}`);
    await page.getByTestId('finish').click({ timeout: 5000 });
    steps.push(`clicked Finish → ${page.url().split('/').pop()}`);
  } catch (e) {
    steps.push(`stopped: ${e.message.split('\n')[0]}`);
  }
  const header = await page.getByTestId('complete-header').innerText({ timeout: 5000 }).catch(() => '(no confirmation)');
  await record(page, `${steps.join(' · ')} · result: "${header}"`);
  expect(header).toBe('Thank you for your order!');
});

tc('TC-30', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('performance_glitch_user');
  await page.getByTestId('password').fill(PASSWORD);
  const start = Date.now();
  await page.getByTestId('login-button').click();
  await page.getByTestId('title').waitFor({ timeout: 20000 });
  const ms = Date.now() - start;
  await record(page, `Inventory visible after ${(ms / 1000).toFixed(2)} s`);
  expect(ms, 'login should complete within 3 s').toBeLessThanOrEqual(3000);
});
