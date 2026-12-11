# Locator Note

## Overview
- **`tests/new-request-wizard.spec.ts`**: All locators are implemented 100% with `getByRole` (no `getByTestId`, CSS, or XPath selectors were required).
- **`tests/my-requests.spec.ts`**: All locators use `getByRole`, except for the Status filter dropdown documented below.

## Locators That Could Not Be Written Purely with `getByRole` / `getByLabel` / `getByText`

### 1. Status Filter Dropdown (`tests/my-requests.spec.ts`)
- **Locator used:** `page.getByTestId('cs-requests-status-filter').getByRole('combobox')`
- **Reason:** In the Accessibility tree, the Material UI `<Select>` component exposes `role="combobox"`, but its computed accessible name is empty (`Name: ""`) because the `<label>Status</label>` element is not associated via `for`/`id` and the combobox lacks `aria-label` or `aria-labelledby`. Because the *My Requests* page renders four combobox filters (*Status*, *Category*, *Priority*, and *Resolved Status*)—all with empty accessible names—`getByRole('combobox', { name: 'Status' })` and `getByLabel('Status')` fail to match any element, while `getByRole('combobox')` causes a strict mode violation (resolving to 4 elements). Scoping through `getByTestId('cs-requests-status-filter')` was necessary to uniquely locate the combobox.

 **Why not `.first()` / `.nth(0)`:** `page.getByRole('combobox').first()` would technically satisfy the 100% `getByRole` requirement, but relying on DOM order makes the test brittle if the filter layout changes. Scoping through `data-testid` keeps the test stable.