# 🧪 Testing Guide - Bảo Long Scrap Website

## 📋 Overview

This project uses a comprehensive testing strategy including:

- **Unit Tests** - Jest + React Testing Library
- **E2E Tests** - Playwright
- **Performance Tests** - Lighthouse CI
- **Accessibility Tests** - jest-axe

## 🚀 Quick Start

### Run All Tests

```bash
npm test                  # Run unit tests
npm run test:watch        # Watch mode
npm run test:coverage     # With coverage report
npm run test:e2e          # E2E tests
npm run test:all          # All tests
```

## 📦 Testing Stack

### Dependencies

- **Jest** - Test runner
- **@testing-library/react** - React component testing
- **@testing-library/jest-dom** - DOM matchers
- **@testing-library/user-event** - User interaction simulation
- **@playwright/test** - E2E testing framework

### Configuration Files

- `jest.config.js` - Jest configuration
- `jest.setup.js` - Test environment setup
- `playwright.config.js` - Playwright configuration (to be created)

## ✅ Current Test Coverage

### Unit Tests

#### Analytics Library (`src/lib/__tests__/analytics.test.js`)

- ✅ `trackEvent()` - Custom event tracking
- ✅ `trackPageView()` - Page view tracking
- ✅ `trackButtonClick()` - Button interaction tracking
- ✅ `trackPhoneClick()` - Phone click tracking
- ✅ `trackEmailClick()` - Email click tracking
- ✅ `trackFormSubmission()` - Form submission tracking

**Status:** 8/8 tests passing ✅

## 📝 Writing Tests

### Unit Test Example

```javascript
// src/lib/__tests__/analytics.test.js
import { trackEvent } from '../analytics';

describe('Analytics Functions', () => {
  beforeEach(() => {
    window.gtag = jest.fn();
  });

  it('should track event with parameters', () => {
    trackEvent('test_event', { param: 'value' });

    expect(window.gtag).toHaveBeenCalledWith(
      'event',
      'test_event',
      expect.objectContaining({ param: 'value' })
    );
  });
});
```

### Component Test Example

```javascript
// src/components/__tests__/CookieConsent.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import CookieConsent from '../Analytics/CookieConsent';

describe('CookieConsent', () => {
  it('should show banner on first visit', () => {
    render(<CookieConsent />);
    expect(screen.getByText(/Chúng tôi sử dụng cookies/i)).toBeInTheDocument();
  });

  it('should hide banner after acceptance', () => {
    render(<CookieConsent />);
    const acceptButton = screen.getByText(/Chấp nhận/i);
    fireEvent.click(acceptButton);

    expect(localStorage.setItem).toHaveBeenCalledWith('cookie-consent', 'accepted');
  });
});
```

## 🎯 Test Organization

```
src/
├── lib/
│   ├── analytics.js
│   └── __tests__/
│       └── analytics.test.js
├── components/
│   ├── Analytics/
│   │   ├── CookieConsent.js
│   │   └── __tests__/
│   │       └── CookieConsent.test.js
│   └── Header/
│       ├── index.js
│       └── __tests__/
│           └── Header.test.js
└── utils/
    ├── validation.js
    └── __tests__/
        └── validation.test.js
```

## 📊 Coverage Requirements

Target coverage:

- **Statements**: 80%
- **Branches**: 75%
- **Functions**: 80%
- **Lines**: 80%

Check coverage:

```bash
npm run test:coverage
```

Coverage report will be generated in `coverage/` directory.

## 🎭 E2E Testing with Playwright

### Setup

```bash
npx playwright install
```

### Run E2E Tests

```bash
npm run test:e2e          # Headless mode
npm run test:e2e:ui       # UI mode
```

### E2E Test Example

```javascript
// e2e/homepage.spec.js
import { test, expect } from '@playwright/test';

test('homepage loads correctly', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page).toHaveTitle(/Bảo Long Scrap/i);
  await expect(page.locator('header')).toBeVisible();
});

test('cookie consent works', async ({ page }) => {
  await page.goto('http://localhost:3000');

  const banner = page.locator('text=Chúng tôi sử dụng cookies');
  await expect(banner).toBeVisible();

  await page.click('text=Chấp nhận');
  await expect(banner).not.toBeVisible();
});
```

## 🔍 Testing Best Practices

### 1. AAA Pattern

```javascript
test('button click triggers event', () => {
  // Arrange
  const handleClick = jest.fn();
  render(<Button onClick={handleClick} />);

  // Act
  fireEvent.click(screen.getByRole('button'));

  // Assert
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

### 2. Test User Behavior, Not Implementation

```javascript
// ❌ Bad: Testing implementation details
expect(component.state.isOpen).toBe(true);

// ✅ Good: Testing user-visible behavior
expect(screen.getByText('Modal Content')).toBeVisible();
```

### 3. Use Semantic Queries

```javascript
// ✅ Preferred
screen.getByRole('button', { name: /submit/i });
screen.getByLabelText(/email address/i);
screen.getByText(/welcome/i);

// ❌ Avoid
screen.getByTestId('submit-button');
screen.getByClassName('button-primary');
```

### 4. Mock External Dependencies

```javascript
// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ data: 'test' }),
  })
);

// Mock Analytics
window.gtag = jest.fn();

// Mock localStorage
localStorage.setItem = jest.fn();
```

## 🚨 Debugging Tests

### Debug Single Test

```bash
npm test -- --testNamePattern="should track event"
```

### Debug in Watch Mode

```bash
npm run test:watch
```

### VS Code Debugging

Add to `.vscode/launch.json`:

```json
{
  "type": "node",
  "request": "launch",
  "name": "Jest Debug",
  "program": "${workspaceFolder}/node_modules/.bin/jest",
  "args": ["--runInBand", "--no-cache"],
  "console": "integratedTerminal",
  "internalConsoleOptions": "neverOpen"
}
```

## 🎯 Testing Checklist

Before committing:

- [ ] All unit tests passing (`npm test`)
- [ ] Coverage meets requirements (`npm run test:coverage`)
- [ ] E2E tests passing (`npm run test:e2e`)
- [ ] No console errors in tests
- [ ] Tests are independent (no test interdependencies)
- [ ] Mocks are properly cleaned up

## 📚 Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

## 🔄 Continuous Integration

Tests run automatically on:

- Pull Requests
- Push to main branch
- Pre-commit hook (via Husky)

See `.github/workflows/test.yml` for CI configuration.

## 📞 Support

If you encounter issues with tests:

1. Check test output for specific error messages
2. Verify test environment setup in `jest.setup.js`
3. Check for mock configuration issues
4. Review test documentation above

---

**Last Updated:** October 7, 2025  
**Version:** 1.0.0
