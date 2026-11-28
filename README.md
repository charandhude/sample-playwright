# Sample Playwright Project

A TypeScript Playwright Test project. Playwright Test is used instead of TestNG because TestNG is a Java test framework and does not run native TypeScript tests.

## Prerequisites

- Node.js 18 or later
- npm

## Setup

```bash
npm install
npm run install:browsers
```

## Run the tests

```bash
npm test
```

Run a headed browser:

```bash
npm run test:headed
```

Open the HTML report:

```bash
npm run report
```

Debug tests:

```bash
npm run test:debug
```

## Project structure

- `playwright.config.ts` - browser, reporter, timeout, and test settings
- `tests/` - Playwright test specifications
- `tsconfig.json` - TypeScript configuration

## Speedtest automation

The sample test opens Speedtest.net, dismisses its privacy dialog if shown, starts the speed test, and waits 40 seconds. Playwright closes the page when the test finishes.