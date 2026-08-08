# Testing Guide

This guide covers the testing setup for your portfolio website, including unit tests, integration tests, and deployment tests.

## Table of Contents

- [Overview](#overview)
- [Test Types](#test-types)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [CI/CD Integration](#cicd-integration)

## Overview

The project uses three types of tests:

1. **Unit/Automation Tests** (Vitest + React Testing Library) - Test individual components and functions
2. **Integration/E2E Tests** (Playwright) - Test user flows and browser interactions
3. **Deployment Tests** (Custom script) - Validate build and deployment readiness

## Test Types

### 1. Unit/Automation Tests

**Purpose**: Test individual React components in isolation

**Tools**: Vitest, React Testing Library, jsdom

**Location**: `src/test/`

**Examples**:
- `App.test.jsx` - Tests App component rendering and routing
- `PublicHome.test.jsx` - Tests PublicHome component functionality

### 2. Integration/E2E Tests

**Purpose**: Test complete user flows in a browser environment

**Tools**: Playwright

**Location**: `e2e/`

**Examples**:
- `home.spec.ts` - Tests homepage navigation, form submission, and responsive design

### 3. Deployment Tests

**Purpose**: Validate that the application is ready for production deployment

**Tools**: Custom Node.js script

**Location**: `scripts/test-deployment.js`

**Checks**:
- Required files exist (package.json, vite.config.js, etc.)
- Build process completes successfully
- Dist directory and assets are created
- All critical files are present

## Running Tests

### Unit Tests

```bash
# Run unit tests in watch mode
npm run test

# Run unit tests once
npm run test:run

# Run unit tests with UI
npm run test:ui

# Run unit tests with coverage
npm run test:coverage
```

### Integration/E2E Tests

```bash
# Run E2E tests (headless)
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Run E2E tests in headed mode (visible browser)
npm run test:e2e:headed
```

### Deployment Tests

```bash
# Run deployment tests
npm run test:deployment
```

### All Tests

```bash
# Run all tests (unit + E2E + deployment)
npm run test:all
```

## Writing Tests

### Unit Tests

Create test files in `src/test/` with the pattern `*.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from '../components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### Integration Tests

Create test files in `e2e/` with the pattern `*.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test('my user flow', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Click me' }).click();
  await expect(page.getByText('Success')).toBeVisible();
});
```

### Deployment Tests

Add new checks to `scripts/test-deployment.js`:

```javascript
// Add your custom check
log('Test: My custom check...', 'yellow');
const checkPassed = myCustomCheckFunction();
if (checkPassed) {
  log('✓ Check passed', 'green');
  results.push({ test: 'My custom check', passed: true });
} else {
  log('✗ Check failed', 'red');
  results.push({ test: 'My custom check', passed: false });
  allPassed = false;
}
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run unit tests
        run: npm run test:run
      
      - name: Run E2E tests
        run: npm run test:e2e
      
      - name: Run deployment tests
        run: npm run test:deployment
```

### Pre-deployment Checklist

Before deploying to production:

1. ✅ Run `npm run test:all` to ensure all tests pass
2. ✅ Run `npm run build` to verify production build
3. ✅ Run `npm run test:deployment` to validate deployment readiness
4. ✅ Test the built application locally with `npm run preview`

## Troubleshooting

### Unit Tests Fail

- Ensure all dependencies are installed: `npm install`
- Check that `vite.config.js` has the test configuration
- Verify that test files are in the `src/test/` directory

### E2E Tests Fail

- Ensure the dev server is running or configured in playwright.config.ts
- Check that browsers are installed: `npx playwright install`
- Verify that the baseURL in playwright.config.ts matches your dev server

### Deployment Tests Fail

- Ensure `node_modules` is installed: `npm install`
- Check that the build command works: `npm run build`
- Verify all required files are present in the project root

## Test Coverage

To add coverage reporting:

1. Install coverage tool:
```bash
npm install --save-dev @vitest/coverage-v8
```

2. Update `vite.config.js`:
```javascript
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },
});
```

3. Run coverage:
```bash
npm run test:coverage
```

## Best Practices

1. **Write descriptive test names** - Make it clear what each test validates
2. **Test user behavior, not implementation** - Focus on what users see and do
3. **Keep tests independent** - Each test should work in isolation
4. **Use meaningful assertions** - Assert on the most important aspects
5. **Mock external dependencies** - Don't rely on external services in tests
6. **Run tests before committing** - Make it part of your development workflow
7. **Update tests when code changes** - Keep tests in sync with implementation

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
