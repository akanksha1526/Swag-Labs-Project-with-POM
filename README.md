# Swag Labs – End-to-End Test Automation Framework

## Project Overview
This project is an end-to-end web automation testing framework developed for the Swag Labs e-commerce application using Playwright with TypeScript.

The framework follows the Page Object Model (POM) design pattern to create reusable, maintainable, and organized test scripts.

## Technologies Used
- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Allure Reports
- Git & GitHub

## Project Structure
- `pages/` – Page Object Model classes
- `tests/` – Test scripts
- `Fixtures/` – Reusable test fixtures
- `testdata/` – Test data
- `playwright.config.ts` – Playwright configuration
- `allure-results/` – Allure execution results

## Test Scenarios
- User login validation
- Product selection
- Add to cart
- Checkout workflow
- Test data-driven validation

## Installation

Clone the repository:

```bash
git clone https://github.com/akanksha1526/Swag-Labs-Project-with-POM.git
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Run Tests

```bash
npx playwright test
```

## Generate Allure Report

```bash
npx allure generate allure-results --clean
npx allure open
```

## Author
Akanksha Reddy

GitHub: https://github.com/akanksha1526
