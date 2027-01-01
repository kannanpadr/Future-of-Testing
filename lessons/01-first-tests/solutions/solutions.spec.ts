import { test, expect, type Page } from '@playwright/test';

async function signIn(page: Page, password = 'learn123') {
  await page.getByLabel('Username').fill('student');
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('1. a wrong password shows an error', async ({ page }) => {
  await signIn(page, 'wrong');
  await expect(page.getByRole('alert')).toHaveText('Wrong username or password');
});

test('2. after sign-in, the sign-in form is hidden', async ({ page }) => {
  await signIn(page);
  // Check something that should be visible first. Otherwise this test
  // would also pass on a blank page.
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  await expect(page.getByLabel('Username')).toBeHidden();
});

test('3. adding Notebook twice and Pen once gives a cart of 3', async ({ page }) => {
  await signIn(page);
  const addButton = (product: string) =>
    page.getByRole('listitem').filter({ hasText: product }).getByRole('button', { name: 'Add to cart' });

  await addButton('Notebook').click();
  await addButton('Notebook').click();
  await addButton('Pen').click();
  await expect(page.getByTestId('cart-count')).toHaveText('3');
});

test('4. the products appear in the right order', async ({ page }) => {
  await signIn(page);
  await expect(page.getByRole('listitem')).toContainText(['Notebook', 'Pen', 'Backpack']);
});

test('5. signing out brings back the sign-in form', async ({ page }) => {
  await signIn(page);
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
});
