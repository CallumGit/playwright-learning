# Playwright API + UI Test Automation Framework

A test automation framework built with [Playwright](https://playwright.dev), demonstrating both **API** and **UI** testing with a layered, maintainable architecture.

[![Playwright Tests](https://github.com/CallumGit/playwright-qa-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/CallumGit/playwright-qa-framework/actions/workflows/playwright.yml)

---

## About

I'm a QA Engineer with 3.5 years of manual testing experience in e-commerce,
expanding into test automation. This framework is a hands-on project where I
apply automation engineering practices — Page Object Model, fixtures, and
CI/CD — on top of the API and UI testing fundamentals I use day to day.

---

## What this project demonstrates

- **API testing** — full CRUD coverage through a layered service architecture
- **UI testing** — Page Object Model across multiple pages
- **Framework design** — services, helpers, fixtures, validators, and custom matchers
- **Auto-waiting** — resilient assertions with no fixed sleeps
- **Authentication reuse** — `storageState` to log in once and share the session
- **CI/CD** — tests run automatically on every push via GitHub Actions

---

## Tech stack

- **Playwright Test** — test runner and assertions
- **JavaScript (Node.js)** — CommonJS modules
- **GitHub Actions** — continuous integration

---

## Project structure

```
.
├── pages/                  # Page Object Model classes (UI)
│   ├── BasePage.js         #   shared logic (goto, getUrl, getTitle)
│   ├── LoginPage.js        #   login actions + error assertions
│   ├── InventoryPage.js    #   product/cart actions
│   └── CheckoutPage.js     #   checkout form + assertions
├── services/               # API service layer (HTTP verbs per resource)
├── utils/                  # helpers, data factory, validators, custom matchers
├── fixtures/               # custom Playwright fixtures (auth, test data)
├── tests/
│   ├── api/                # API test specs
│   └── ui/                 # UI test specs + auth.setup.js
├── playwright.config.js    # multi-project config (api / ui-setup / ui)
└── .github/workflows/      # GitHub Actions CI pipeline
```

---

## Key concepts shown

### Page Object Model
UI pages are modelled as classes that expose **actions and assertions**, not raw
locators — so tests read like user journeys and changes happen in one place.
All pages extend a shared `BasePage`.

```js
await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');
await inventoryPage.addProductToCart('Sauce Labs Backpack');
```

### Layered API architecture
API calls flow through a service layer, with reusable helpers and workflow
helpers built on top — mirroring how production frameworks are structured.

```
Test → Workflow Helper → Helper → Service → API
```

### Fixtures & storageState
Custom fixtures provide ready-made starting states (e.g. a logged-in page).
`storageState` authenticates once and reuses the session across the suite for speed.

---

## Running the tests

Install dependencies and browsers:

```bash
npm ci
npx playwright install
```

Run the suites:

```bash
npm run test:api     # API tests only
npm run test:ui      # UI tests only
npm test             # everything
npm run report       # open the HTML report
```

---

## Continuous Integration

Every push to `master` triggers the GitHub Actions pipeline, which installs
dependencies, installs browsers, runs the API suite, and uploads the HTML
report as a downloadable artifact. See the **Actions** tab for run history.

---

## Notes

- The API tests run against [JSONPlaceholder](https://jsonplaceholder.typicode.com),
  a public fake API used for demonstration. Some endpoints don't persist data,
  which is documented in the relevant tests.
- The UI tests run against [SauceDemo](https://www.saucedemo.com), a public
  practice site for UI automation.

---

## About me

**Callum Turner** — QA Engineer (Manual → Automation)

3.5 years of manual QA in e-commerce: API testing (Postman), test case design
and execution (TestRail), defect tracking (Jira), SQL, and log analysis (GCP,
Graylog), working in Agile/Scrum teams. Currently building automation skills
with Playwright and JavaScript.

- GitHub: [@CallumGit](https://github.com/CallumGit)
- LinkedIn: [callum-turner-46447a219](https://www.linkedin.com/in/callum-turner-46447a219/)
