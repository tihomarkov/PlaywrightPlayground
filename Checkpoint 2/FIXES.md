# Fixes · Checkpoint 2

Fill in one section per broken test. Two or three sentences each are enough.

## Broken test 1 · `tests/broken/login-header.spec.ts`

**What I saw (the error):**
The test failed at line 11 with a strict mode violation: `getByRole('button', { name: 'Login' })` matched 6 elements instead of 1 (the submit button plus the 5 demo account prefill buttons). Later in the test, lines 14–16 also used `waitForTimeout(500)` followed by `isVisible()`.

**Root cause (why it failed):**
By default, `getByRole` matches names partially and without case sensitivity, so `'Login'` also matched the demo buttons whose `aria-label` starts with `"Prefill login form with ..."`. In addition, `waitForTimeout(500)` is a fixed sleep that does not guarantee the page is ready, and `isVisible()` checks only once immediately without waiting for the header to appear.

**Fix (what I changed and why this is the right fix):**
I added `{ exact: true }` to `getByRole('button', { name: 'Login', exact: true })` so only the real submit button matches. I also removed `waitForTimeout(500)` and `isVisible()` and replaced them with `await expect(page.getByRole('banner')).toBeVisible()`, which automatically waits for the header and continues as soon as it appears.

## Broken test 2 · `tests/broken/my-requests.spec.ts`

**What I saw (the error):**
Two errors appeared in this file. The first test failed with a strict mode violation because `getByText('Your service request has been submitted successfully!')` matched 2 identical alert elements (`cs-form-submit-success` and `cs-submit-success`). The second test failed at `fill(createdTitle)` with `value: expected string, got undefined` — both when the first test failed and when running the second test on its own with `-g "Submitted"`.

**Root cause (why it failed):**
The portal renders the same success message twice, so a plain `getByText` locator matches both alerts and fails strict mode. More importantly, the second test depended on shared module-level state (`let createdTitle: string`) set by the first test; because Playwright isolates tests and can run them independently or in parallel, `createdTitle` was `undefined` in the second test.

**Fix (what I changed and why this is the right fix):**
In the first test, I targeted `page.getByTestId('cs-submit-success')` (with a comment explaining the duplicate alert). I removed the shared `createdTitle` variable so both tests use their own local `const title = uniqueTitle(...)`, and updated the second test to call `submitRequest(page, title)` so it creates its own data. I also removed `.first()` and asserted `toHaveCount(1)` on the row containing a `cell` and the unique title before checking `'Submitted'`.