# Lesson 1: first tests, locators and assertions

**Goal:** write a stable test without a single sleep, and explain why it is stable.

Plan on about two hours.

## 1. Look at the app (10 min)

Run `npm run app`, open http://localhost:3000 and sign in with `student` / `learn123`. Notice that the products take a moment to appear. Stop the app with Ctrl+C.

## 2. Read and run the examples (30 min)

Read `examples.spec.ts`, then run:

```
npx playwright test examples
npx playwright test examples --ui
```

In UI mode, click each step and watch the page before and after it.

**Break it on purpose.** In the cart test, replace the two `backpack` lines with the line below. Run it, read the strict mode error, then undo the change.

```ts
await page.getByRole('button', { name: 'Add to cart' }).click();
```

## 3. Understand four ideas (20 min)

| Idea | In one line |
| --- | --- |
| Locator | A description of how to find an element. It is looked up again each time you use it. |
| Auto-waiting | `click()` waits until the element is visible, stable, enabled and not covered. |
| Web-first assertion | `await expect(locator).toHaveText()` retries until it passes or times out. |
| Strict mode | An action fails if its locator matches more than one element. |

Choose locators in this order: `getByRole`, then `getByLabel` for form fields, then `getByText`, then `getByTestId`. Use CSS or XPath last.

**A common mistake:**

```ts
expect(await locator.isVisible()).toBe(true); // checks once: flaky
await expect(locator).toBeVisible();          // retries: stable
```

## 4. Do the exercises (45 min)

Work through `exercises.spec.ts`, running `npx playwright test exercises`. Compare with `solutions/` only after you have tried.

## 5. Explain it aloud (15 min)

Answer each question in under a minute without notes. Record yourself once.

1. What is the difference between a locator and an element handle?
2. What does auto-waiting cover, and what does it not cover?
3. Why is `getByRole` the first choice?
4. You get a strict mode violation. What do you do?
5. Why should you avoid `waitForTimeout`?

<details>
<summary>Points a good answer includes</summary>

1. A locator is looked up at each use, so it survives a re-render. An element handle points to one DOM node and can go stale.
2. It covers whether an element is ready for an action. It does not know your business state, such as "the order has been saved". Assert on that state.
3. It finds elements the way users and assistive technology do, and it survives CSS and layout changes.
4. Narrow the scope, for example by filtering to one row. `.first()` only hides the problem unless order is what you mean.
5. Too short and it is flaky, too long and it is slow. Wait for a condition instead.

</details>

**Done when** all five exercises pass and you can answer all five questions aloud.
