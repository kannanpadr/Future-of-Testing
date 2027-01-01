import { test, expect } from '@playwright/test';

// Runs before every test. Each test gets a fresh browser context,
// so nothing (cookies, storage, sign-in) leaks from one test to another.
test.beforeEach(async ({ page }) => {
  await page.goto('/'); // baseURL comes from playwright.config.ts
});

test('shows the sign-in form', async ({ page }) => {
  await expect(page).toHaveTitle('Practice Shop');
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
});

test('signs in and lists the products', async ({ page }) => {
  await page.getByLabel('Username').fill('student');
  await page.getByLabel('Password').fill('learn123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  // The API takes 800 ms. There is no sleep here: toHaveCount keeps
  // checking until the list has 3 items or the timeout is reached.
  const items = page.getByRole('list', { name: 'Products' }).getByRole('listitem');
  await expect(items).toHaveCount(3);
});

test('adds one specific product to the cart', async ({ page }) => {
  await page.getByLabel('Username').fill('student');
  await page.getByLabel('Password').fill('learn123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  // There are three "Add to cart" buttons. Clicking that name alone would
  // fail with a strict mode violation, so first narrow down to one row.
  const backpack = page.getByRole('listitem').filter({ hasText: 'Backpack' });
  await backpack.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.getByTestId('cart-count')).toHaveText('1');
});
