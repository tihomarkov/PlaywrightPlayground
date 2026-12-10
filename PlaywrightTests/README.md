## Setup
1. Go to the project folder: `cd PlaywrightTests`
2. Install packages: `npm install`
3. Install browsers: `npx playwright install`
4. Create `.env` from `.env.example`

## Run Tests
- Run tests in Chromium and Firefox: `npx playwright test --project=chromium --project=firefox`
- Open HTML report: `npx playwright show-report`