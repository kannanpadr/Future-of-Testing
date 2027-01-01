import { test } from '@playwright/test';

// Your turn. For each exercise, change `test.fixme` to `test`, add `expect`
// to the import above, and write the body. Try for 15 minutes before you
// open solutions/solutions.spec.ts.

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.fixme('1. a wrong password shows an error', async ({ page }) => {
  // Hint: the error message has the role "alert".
});

test.fixme('2. after sign-in, the sign-in form is hidden', async ({ page }) => {
  // Hint: toBeHidden()
});

test.fixme('3. adding Notebook twice and Pen once gives a cart of 3', async ({ page }) => {
  // Hint: filter the list items, and reuse one locator for both clicks.
});

test.fixme('4. the products appear in the right order', async ({ page }) => {
  // Hint: toContainText() accepts an array when the locator matches a list.
});

test.fixme('5. signing out brings back the sign-in form', async ({ page }) => {
  // Hint: you have now repeated the sign-in steps several times.
  // Move them into a helper function with a typed parameter: (page: Page).
});
