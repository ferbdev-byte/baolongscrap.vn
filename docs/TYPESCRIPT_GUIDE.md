# 📘 TypeScript Guide - Bảo Long Scrap Website

## 🎯 Overview

Project đã được setup TypeScript để:

- ✅ Type safety cho Analytics tracking
- ✅ Better IDE autocomplete
- ✅ Catch errors at compile time
- ✅ Self-documenting code

**Strategy:** Gradual migration - JavaScript và TypeScript coexist.

## 🚀 Quick Start

### Check Types

```bash
npx tsc --noEmit
```

### Run Tests

```bash
npm test  # Jest supports both JS and TS
```

## 📦 TypeScript Setup

### Installed Packages

```json
{
  "typescript": "latest",
  "@types/react": "latest",
  "@types/node": "latest",
  "@types/jest": "latest"
}
```

### Configuration (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true, // ← JavaScript files allowed
    "strict": true, // ← Strict type checking
    "noEmit": true, // ← Type check only
    "jsx": "preserve", // ← Next.js handles JSX
    "paths": {
      "@/*": ["./*"],
      "@/src/*": ["./src/*"]
    }
  }
}
```

## 📝 Type Definitions

### Analytics Types (`src/types/analytics.d.ts`)

All Google Analytics tracking functions are fully typed:

```typescript
import { trackEvent, trackPhoneClick, trackButtonClick } from '@/src/lib/analytics.ts';

// ✅ Type-safe tracking
trackEvent('custom_event', {
  param1: 'value',
  param2: 123,
});

// ✅ Autocomplete for parameters
trackPhoneClick('+84876789252', 'header');

// ✅ Type checking for button clicks
trackButtonClick('contact_cta', {
  location: 'homepage',
  service: 'tieu-huy-tai-lieu',
});
```

### Environment Variables (`src/types/env.d.ts`)

All env variables are typed:

```typescript
// ✅ Autocomplete
process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// ✅ Type checking
process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT;
// Type: 'development' | 'staging' | 'production'
```

### Blog Types (`src/types/blog.d.ts`)

```typescript
import type { BlogPost, BlogCategory } from '@/src/types/blog';

const post: BlogPost = {
  title: 'Example',
  publishedAt: '2025-01-01',
  // ... ✅ All fields typed
};
```

## 🔄 Migrated Files

### ✅ Completed Migrations

1. **`src/lib/analytics.js` → `analytics.ts`**
   - All functions fully typed
   - Event parameters validated
   - Return types explicit

2. **Type Definition Files:**
   - `src/types/analytics.d.ts` - GA4 types
   - `src/types/env.d.ts` - Environment variables
   - `src/types/blog.d.ts` - Content types

### 📁 File Structure

```
src/
├── lib/
│   ├── analytics.ts          ← TypeScript (migrated)
│   └── analytics.js          ← Keep for backwards compatibility
├── types/
│   ├── analytics.d.ts        ← Analytics types
│   ├── env.d.ts              ← Environment types
│   └── blog.d.ts             ← Content types
└── components/
    ├── Analytics/
    │   ├── PageViewTracker.js    ← JavaScript (imports .ts)
    │   ├── WebVitalsTracker.js   ← JavaScript (imports .ts)
    │   └── CookieConsent.js      ← JavaScript (imports .ts)
    └── ...other components (JavaScript)
```

## 💡 Usage Examples

### Track Events with Types

```typescript
import {
  trackEvent,
  trackButtonClick,
  trackPhoneClick,
  trackFormSubmission,
  trackWebVital,
} from '@/src/lib/analytics.ts';

// ✅ Custom event with type safety
trackEvent('purchase', {
  item_name: 'Service A',
  value: 1000000,
  currency: 'VND',
});

// ✅ Button click - autocomplete available
trackButtonClick('cta_button', {
  location: 'homepage',
  section: 'hero',
});

// ✅ Phone click
trackPhoneClick('+84876789252', 'floating_button');

// ✅ Form submission
trackFormSubmission('contact', {
  has_phone: true,
  service_type: 'tieu-huy-tai-lieu',
});

// ✅ Web Vitals
trackWebVital({
  name: 'LCP',
  value: 2500,
  id: 'v3-1234567890',
  rating: 'good',
});
```

### Component Props (Future Migration)

When migrating components to `.tsx`:

```typescript
// Header.tsx
interface HeaderProps {
  sticky?: boolean;
  transparent?: boolean;
  className?: string;
}

export default function Header({
  sticky = true,
  transparent = false,
  className = '',
}: HeaderProps) {
  // ...
}
```

## 🎯 Best Practices

### 1. Use Type Inference

```typescript
// ✅ Good - Let TypeScript infer
const name = 'Bảo Long Scrap';
const count = 42;

// ❌ Unnecessary - Type is obvious
const name: string = 'Bảo Long Scrap';
const count: number = 42;
```

### 2. Explicit Function Returns

```typescript
// ✅ Good - Explicit return type
export const trackEvent = (name: string, params: EventParams): void => {
  // ...
};

// ❌ Avoid - Implicit return
export const trackEvent = (name: string, params: EventParams) => {
  // ...
};
```

### 3. Use Type Aliases

```typescript
// ✅ Good - Reusable types
type TrackingParams = {
  location: string;
  timestamp: string;
};

// ✅ Good - Composable
type ButtonParams = TrackingParams & {
  button_name: string;
};
```

### 4. Avoid `any`

```typescript
// ❌ Bad - Loses type safety
const data: any = fetchData();

// ✅ Good - Proper typing
const data: BlogPost = fetchData();

// ✅ Good - Unknown for uncertain types
const data: unknown = fetchData();
if (isValidData(data)) {
  // Type narrowed here
}
```

## 🔍 Type Checking

### Check All Files

```bash
npx tsc --noEmit
```

### Check Specific File

```bash
npx tsc --noEmit src/lib/analytics.ts
```

### Watch Mode

```bash
npx tsc --noEmit --watch
```

## 🧪 Testing with TypeScript

Jest automatically handles TypeScript files:

```typescript
// analytics.test.ts
import { trackEvent } from '../analytics.ts';

describe('Analytics', () => {
  it('should track events', () => {
    trackEvent('test', { param: 'value' });

    expect(window.gtag).toHaveBeenCalledWith(
      'event',
      'test',
      expect.objectContaining({ param: 'value' })
    );
  });
});
```

## 📚 Migration Strategy

### Phase 1: ✅ COMPLETED

- [x] Setup TypeScript
- [x] Create type definitions
- [x] Migrate analytics library
- [x] Update imports

### Phase 2: Optional (Future)

- [ ] Migrate critical components to `.tsx`
- [ ] Add prop types to all components
- [ ] Migrate utility functions
- [ ] Add stricter type checking

### Phase 3: Optional (Future)

- [ ] Enable `strictNullChecks`
- [ ] Enable `noImplicitAny` globally
- [ ] Remove `allowJs` flag
- [ ] Full TypeScript migration

## 🎨 IDE Setup

### VS Code Extensions

- **ESLint** - Linting
- **TypeScript Vue Plugin (Volar)** - Enhanced TS support
- **Pretty TypeScript Errors** - Better error messages

### VS Code Settings

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## 🐛 Common Issues

### Issue 1: Import Path Errors

```typescript
// ❌ Error: Cannot find module
import { trackEvent } from '@/src/lib/analytics';

// ✅ Fix: Add .ts extension
import { trackEvent } from '@/src/lib/analytics.ts';
```

### Issue 2: Type vs Interface

```typescript
// ✅ Use type for unions/intersections
type Status = 'pending' | 'success' | 'error';

// ✅ Use interface for objects
interface User {
  name: string;
  email: string;
}
```

### Issue 3: Optional Properties

```typescript
// ✅ Optional with ?
interface TrackingParams {
  required: string;
  optional?: string;
}

// ✅ Or with Partial
type PartialParams = Partial<TrackingParams>;
```

## 📊 Benefits Achieved

### Before TypeScript

```javascript
// No autocomplete
trackEvent('custom_event', { param: 'value' });

// Typos not caught
trackPhoneClick(phoneNumber, 'hedaer'); // ❌ typo

// No parameter hints
trackButtonClick('btn', { wrong: 'param' });
```

### After TypeScript

```typescript
// ✅ Full autocomplete
trackEvent('custom_event', { param: 'value' });

// ✅ Typos caught at compile time
trackPhoneClick(phoneNumber, 'hedaer');
// Error: Type '"hedaer"' is not assignable to type 'string'

// ✅ Parameter validation
trackButtonClick('btn', { button_name: 'contact' });
// Hint: Expected parameters shown in IDE
```

## 🔗 Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Next.js TypeScript](https://nextjs.org/docs/basic-features/typescript)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

## ✅ Checklist

Current Status:

- [x] TypeScript installed and configured
- [x] Type definitions created
- [x] Analytics library migrated
- [x] Tests passing with TypeScript
- [x] Documentation complete
- [ ] Component migration (optional)
- [ ] Strict mode (optional)
- [ ] Full migration (future)

---

**Last Updated:** October 7, 2025  
**Version:** 1.0.0  
**Status:** ✅ Production Ready (Gradual Migration)
