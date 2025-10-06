# 🐛 SENTRY - ERROR TRACKING & MONITORING

**Hướng dẫn chi tiết setup và sử dụng Sentry cho Next.js**

---

## 📋 MỤC LỤC

1. [Sentry là gì?](#sentry-là-gì)
2. [Tại sao cần Sentry?](#tại-sao-cần-sentry)
3. [Setup Sentry](#setup-sentry)
4. [Configuration](#configuration)
5. [Usage Guide](#usage-guide)
6. [Best Practices](#best-practices)
7. [Testing](#testing)
8. [Monitoring & Alerts](#monitoring--alerts)
9. [Performance Monitoring](#performance-monitoring)
10. [Troubleshooting](#troubleshooting)

---

## 🤔 SENTRY LÀ GÌ?

Sentry là một **error tracking platform** giúp developers:

- ✅ **Theo dõi errors** real-time trong production
- ✅ **Debug nhanh** với stack traces chi tiết
- ✅ **Monitor performance** của ứng dụng
- ✅ **Track user impact** khi có lỗi
- ✅ **Nhận alerts** ngay khi có issue

### **Sentry vs Console.log**

| Feature           | console.log    | Sentry                  |
| ----------------- | -------------- | ----------------------- |
| Production errors | ❌ Mất hết     | ✅ Track hết            |
| Stack trace       | ❌ Không có    | ✅ Chi tiết             |
| User context      | ❌ Không có    | ✅ Browser, OS, actions |
| Alerts            | ❌ Không có    | ✅ Email, Slack         |
| Search & filter   | ❌ Không có    | ✅ Powerful search      |
| Performance       | ❌ Không track | ✅ Full monitoring      |

---

## 💡 TẠI SAO CẦN SENTRY?

### **Scenario thực tế:**

**KHÔNG có Sentry:**

```
User: "Website bị lỗi!"
Dev: "Lỗi gì? Ở đâu? Khi nào? Làm gì trước đó?"
User: "Không nhớ..."
Dev: "😭 Không reproduce được..."
```

**CÓ Sentry:**

```
Sentry Alert: "TypeError in ContactForm.js line 42"
- User: john@example.com
- Browser: Chrome 120
- Action: Submitted contact form
- Stack trace: Full details
Dev: "Found it! Fix in 5 minutes" ✅
```

### **Benefits cho Bảo Long Scrap:**

1. **Biết ngay khi có lỗi**
   - Contact form không gửi được
   - Payment processing failed
   - API timeout

2. **Fix nhanh hơn**
   - Stack trace đầy đủ
   - Reproduce steps
   - User context

3. **Improve UX**
   - Track performance issues
   - Identify slow pages
   - Optimize based on data

4. **Professional image**
   - Proactive error handling
   - Quick response time
   - Better reliability

---

## 🚀 SETUP SENTRY

### **Step 1: Create Sentry Account**

1. Truy cập: https://sentry.io/signup/
2. Sign up (FREE account)
3. Create organization: "Bao Long Scrap"
4. Create project: "baolongscrap-website"
5. Platform: Next.js

**FREE Plan includes:**

- ✅ 5,000 errors/month
- ✅ 10,000 performance transactions/month
- ✅ 30 days data retention
- ✅ Unlimited projects
- ✅ Email alerts

### **Step 2: Install Sentry**

```bash
# Cực kỳ dễ - Sentry Wizard tự động cài đặt
npx @sentry/wizard@latest -i nextjs

# Wizard sẽ:
# ✅ Cài packages cần thiết
# ✅ Tạo config files
# ✅ Setup sourcemaps
# ✅ Configure build
```

**Packages sẽ được cài:**

```json
{
  "@sentry/nextjs": "^8.x.x",
  "@sentry/cli": "^2.x.x"
}
```

### **Step 3: Configure Environment Variables**

Wizard sẽ tạo `.env.sentry-build-plugin` với:

```bash
SENTRY_AUTH_TOKEN=your_auth_token
SENTRY_ORG=bao-long-scrap
SENTRY_PROJECT=baolongscrap-website
```

**Thêm vào `.env.local`:**

```bash
# Sentry Configuration
NEXT_PUBLIC_SENTRY_DSN=https://xxxxx@xxxxx.ingest.sentry.io/xxxxx
SENTRY_AUTH_TOKEN=your_auth_token_here

# Environment (development, staging, production)
NEXT_PUBLIC_SENTRY_ENVIRONMENT=production

# Release version (optional)
SENTRY_RELEASE=1.0.0
```

**Thêm vào `.env.example`:**

```bash
# ============================================
# SENTRY ERROR TRACKING - OPTIONAL
# ============================================
NEXT_PUBLIC_SENTRY_DSN=https://xxxxx@xxxxx.ingest.sentry.io/xxxxx
SENTRY_AUTH_TOKEN=your_auth_token_here
NEXT_PUBLIC_SENTRY_ENVIRONMENT=production
SENTRY_RELEASE=1.0.0
```

### **Step 4: Configuration Files**

Wizard tạo 3 files:

#### **1. `sentry.client.config.js`** (Client-side)

```javascript
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Adjust this value in production, or use tracesSampler for finer control
  tracesSampleRate: 1.0,

  // Setting this option to true will print useful information to the console
  debug: false,

  // Environment
  environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT || 'development',

  // Release version
  release: process.env.SENTRY_RELEASE,

  // Replay settings
  replaysOnErrorSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,

  integrations: [
    new Sentry.Replay({
      maskAllText: true,
      blockAllMedia: true,
    }),
    new Sentry.BrowserTracing({
      // Custom routing instrumentation
      tracingOrigins: ['localhost', 'baolongscrap.vn', /^\//],
    }),
  ],

  // Performance Monitoring
  beforeSend(event, hint) {
    // Filter out errors from extensions
    if (event.exception) {
      const error = hint.originalException;
      if (error && error.message && error.message.includes('extension://')) {
        return null;
      }
    }
    return event;
  },

  // Ignore certain errors
  ignoreErrors: [
    // Browser extensions
    'top.GLOBALS',
    'chrome-extension://',
    'moz-extension://',
    // Network errors
    'NetworkError',
    'Failed to fetch',
    // User cancelled
    'AbortError',
  ],
});
```

#### **2. `sentry.server.config.js`** (Server-side)

```javascript
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  tracesSampleRate: 1.0,
  debug: false,
  environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT || 'development',
  release: process.env.SENTRY_RELEASE,

  // Server-specific configuration
  integrations: [new Sentry.Integrations.Http({ tracing: true })],

  beforeSend(event, hint) {
    // Don't send errors from health checks
    if (event.request && event.request.url && event.request.url.includes('/api/health')) {
      return null;
    }
    return event;
  },
});
```

#### **3. `sentry.edge.config.js`** (Edge Runtime)

```javascript
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  debug: false,
  environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT || 'development',
});
```

### **Step 5: Update `.gitignore`**

```bash
# Sentry
.env.sentry-build-plugin
.sentryclirc
```

---

## ⚙️ CONFIGURATION ADVANCED

### **Custom Sentry Configuration**

Tạo file `src/lib/sentry.js`:

```javascript
import * as Sentry from '@sentry/nextjs';

/**
 * Initialize Sentry with custom config
 */
export function initSentry() {
  const isProduction = process.env.NODE_ENV === 'production';
  const isDevelopment = process.env.NODE_ENV === 'development';

  if (!process.env.NEXT_PUBLIC_SENTRY_DSN) {
    if (isDevelopment) {
      console.warn('⚠️ SENTRY_DSN not configured. Error tracking disabled.');
    }
    return;
  }

  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT,
    release: process.env.SENTRY_RELEASE,

    // Sample rate based on environment
    tracesSampleRate: isProduction ? 0.1 : 1.0, // 10% in prod, 100% in dev

    // Enable debug in development
    debug: isDevelopment,

    // Performance monitoring
    integrations: [
      new Sentry.BrowserTracing({
        tracingOrigins: ['localhost', 'baolongscrap.vn', /^\//],
        routingInstrumentation: Sentry.nextRouterInstrumentation,
      }),
      new Sentry.Replay({
        maskAllText: true,
        blockAllMedia: true,
      }),
    ],

    // Session replay
    replaysOnErrorSampleRate: 1.0,
    replaysSessionSampleRate: isProduction ? 0.1 : 0,

    // Custom error filtering
    beforeSend(event, hint) {
      return filterError(event, hint);
    },

    // Ignore specific errors
    ignoreErrors: [
      // Browser extensions
      /chrome-extension:\/\//,
      /moz-extension:\/\//,

      // Network errors
      'NetworkError',
      'Failed to fetch',
      'Load failed',

      // User cancelled actions
      'AbortError',
      'The user aborted a request',

      // Third-party scripts
      'Script error',

      // Common errors to ignore
      'ResizeObserver loop limit exceeded',
      'Non-Error promise rejection captured',
    ],
  });
}

/**
 * Filter errors before sending to Sentry
 */
function filterError(event, hint) {
  const error = hint.originalException;

  // Filter browser extension errors
  if (error && error.stack && error.stack.includes('extension://')) {
    return null;
  }

  // Filter errors from health checks
  if (event.request?.url?.includes('/api/health')) {
    return null;
  }

  // Filter certain status codes
  if (event.tags?.['http.status_code'] === '404') {
    return null; // Don't track 404s
  }

  return event;
}

/**
 * Set user context
 */
export function setUserContext(user) {
  if (!user) {
    Sentry.setUser(null);
    return;
  }

  Sentry.setUser({
    id: user.id,
    email: user.email,
    username: user.name,
    ip_address: '{{auto}}', // Auto-detect IP
  });
}

/**
 * Set custom context
 */
export function setContext(key, value) {
  Sentry.setContext(key, value);
}

/**
 * Add breadcrumb
 */
export function addBreadcrumb(message, category = 'custom', level = 'info') {
  Sentry.addBreadcrumb({
    message,
    category,
    level,
    timestamp: Date.now() / 1000,
  });
}

/**
 * Capture exception manually
 */
export function captureException(error, context = {}) {
  Sentry.captureException(error, {
    contexts: context,
  });
}

/**
 * Capture message
 */
export function captureMessage(message, level = 'info') {
  Sentry.captureMessage(message, level);
}

/**
 * Start transaction for performance monitoring
 */
export function startTransaction(name, op = 'custom') {
  return Sentry.startTransaction({
    name,
    op,
  });
}
```

---

## 📖 USAGE GUIDE

### **1. Automatic Error Tracking**

Sentry tự động track:

- ✅ Unhandled exceptions
- ✅ Promise rejections
- ✅ Console errors
- ✅ React component errors

**Không cần làm gì cả!** Errors sẽ tự động được gửi lên Sentry.

### **2. Manual Error Tracking**

#### **Basic Usage**

```javascript
import * as Sentry from '@sentry/nextjs';

try {
  // Your code
  riskyOperation();
} catch (error) {
  // Send to Sentry
  Sentry.captureException(error);

  // Still handle error normally
  console.error('Error:', error);
  showErrorToUser();
}
```

#### **With Context**

```javascript
import * as Sentry from '@sentry/nextjs';

try {
  await submitContactForm(formData);
} catch (error) {
  Sentry.captureException(error, {
    contexts: {
      form: {
        name: formData.name,
        email: formData.email,
        // Don't send sensitive data!
      },
    },
    tags: {
      form_type: 'contact',
      source: 'homepage',
    },
    level: 'error',
  });
}
```

### **3. Track User Actions (Breadcrumbs)**

```javascript
import * as Sentry from '@sentry/nextjs';

// Track user navigation
Sentry.addBreadcrumb({
  category: 'navigation',
  message: 'User navigated to contact page',
  level: 'info',
});

// Track button clicks
function handleContactClick() {
  Sentry.addBreadcrumb({
    category: 'ui',
    message: 'User clicked contact button',
    level: 'info',
  });

  // ... your code
}

// Track form submissions
function handleFormSubmit(data) {
  Sentry.addBreadcrumb({
    category: 'form',
    message: 'Contact form submitted',
    data: {
      formType: 'contact',
      hasPhone: !!data.phone,
    },
    level: 'info',
  });

  // ... submit logic
}
```

### **4. Set User Context**

```javascript
import * as Sentry from '@sentry/nextjs';

// When user logs in or identifies
Sentry.setUser({
  id: user.id,
  email: user.email,
  username: user.name,
  // Don't include sensitive data!
});

// Clear user context on logout
Sentry.setUser(null);
```

### **5. Custom Tags**

```javascript
import * as Sentry from '@sentry/nextjs';

// Set tags for filtering
Sentry.setTag('page_type', 'contact');
Sentry.setTag('user_role', 'customer');
Sentry.setTag('feature_flag', 'new_ui');
```

### **6. Performance Monitoring**

```javascript
import * as Sentry from '@sentry/nextjs';

// Track performance of specific operations
const transaction = Sentry.startTransaction({
  name: 'Contact Form Submission',
  op: 'form.submit',
});

try {
  // Start span for validation
  const validationSpan = transaction.startChild({
    op: 'validation',
    description: 'Validate form data',
  });

  await validateForm(data);
  validationSpan.finish();

  // Start span for API call
  const apiSpan = transaction.startChild({
    op: 'http.client',
    description: 'POST /api/contact',
  });

  await submitToAPI(data);
  apiSpan.finish();

  transaction.setStatus('ok');
} catch (error) {
  transaction.setStatus('internal_error');
  Sentry.captureException(error);
} finally {
  transaction.finish();
}
```

---

## 🎯 INTEGRATION VỚI DỰ ÁN

### **1. Contact Form Integration**

```javascript
// src/components/Contact/ContactForm.js
'use client';

import { useState } from 'react';
import * as Sentry from '@sentry/nextjs';
import { contactFormSchema, validateData } from '@/lib/validations';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();

    // Start performance tracking
    const transaction = Sentry.startTransaction({
      name: 'Contact Form Submission',
      op: 'form.submit',
    });

    try {
      setIsSubmitting(true);

      // Add breadcrumb
      Sentry.addBreadcrumb({
        category: 'form',
        message: 'Contact form submit started',
        level: 'info',
      });

      // Get form data
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData);

      // Validate (track performance)
      const validationSpan = transaction.startChild({
        op: 'validation',
        description: 'Validate form data',
      });

      const result = validateData(contactFormSchema, data);
      validationSpan.finish();

      if (!result.success) {
        Sentry.captureMessage('Form validation failed', {
          level: 'warning',
          contexts: {
            validation: {
              errors: result.errors,
            },
          },
        });

        setErrors(result.errors);
        transaction.setStatus('invalid_argument');
        return;
      }

      // Submit to API (track performance)
      const apiSpan = transaction.startChild({
        op: 'http.client',
        description: 'POST /api/contact',
      });

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      });

      apiSpan.finish();

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      // Success!
      Sentry.addBreadcrumb({
        category: 'form',
        message: 'Contact form submitted successfully',
        level: 'info',
      });

      transaction.setStatus('ok');
      showSuccessMessage();
    } catch (error) {
      // Capture error with context
      Sentry.captureException(error, {
        contexts: {
          form: {
            type: 'contact',
            hasPhone: !!data.phone,
            // Don't send actual form data (privacy)
          },
        },
        tags: {
          form_type: 'contact',
          error_location: 'form_submission',
        },
      });

      transaction.setStatus('internal_error');
      showErrorMessage();
    } finally {
      setIsSubmitting(false);
      transaction.finish();
    }
  };

  return <form onSubmit={handleSubmit}>{/* ... form fields ... */}</form>;
}
```

### **2. API Route Integration**

```javascript
// src/app/api/contact/route.js
import { NextResponse } from 'next/server';
import * as Sentry from '@sentry/nextjs';
import { contactFormSchema, validateData } from '@/lib/validations';

export async function POST(request) {
  // Start transaction
  const transaction = Sentry.getCurrentHub().getScope()?.getTransaction();

  try {
    // Parse request
    const data = await request.json();

    // Add breadcrumb
    Sentry.addBreadcrumb({
      category: 'api',
      message: 'Contact API called',
      level: 'info',
    });

    // Validate
    const span = transaction?.startChild({
      op: 'validation',
      description: 'Validate contact form data',
    });

    const result = validateData(contactFormSchema, data);
    span?.finish();

    if (!result.success) {
      Sentry.captureMessage('API validation failed', {
        level: 'warning',
        contexts: {
          validation: result.errors,
        },
      });

      return NextResponse.json(
        { error: 'Validation failed', errors: result.errors },
        { status: 400 }
      );
    }

    // Save to database
    const dbSpan = transaction?.startChild({
      op: 'db.query',
      description: 'Insert contact to Supabase',
    });

    const { error: dbError } = await supabase.from('contacts').insert([result.data]);

    dbSpan?.finish();

    if (dbError) {
      throw dbError;
    }

    // Send email
    const emailSpan = transaction?.startChild({
      op: 'email',
      description: 'Send confirmation email',
    });

    await sendEmail(result.data);
    emailSpan?.finish();

    // Success
    return NextResponse.json({ success: true });
  } catch (error) {
    // Capture error
    Sentry.captureException(error, {
      tags: {
        api_route: '/api/contact',
      },
    });

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
```

### **3. Error Boundary Integration**

```javascript
// src/components/ErrorBoundary.js
'use client';

import React from 'react';
import * as Sentry from '@sentry/nextjs';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Send to Sentry with component stack
    Sentry.captureException(error, {
      contexts: {
        react: {
          componentStack: errorInfo.componentStack,
        },
      },
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h2>Đã xảy ra lỗi</h2>
          <p>Chúng tôi đã được thông báo và sẽ khắc phục sớm.</p>
          <button onClick={() => window.location.reload()}>Tải lại trang</button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

### **4. Next.js App Integration**

```javascript
// src/app/layout.js
import { ErrorBoundary } from '@/components/ErrorBoundary';

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  );
}
```

---

## ✅ BEST PRACTICES

### **1. Privacy & Security**

```javascript
// ❌ DON'T - Send sensitive data
Sentry.captureException(error, {
  contexts: {
    user: {
      password: user.password, // NEVER!
      creditCard: card.number, // NEVER!
      apiKey: API_KEY, // NEVER!
    },
  },
});

// ✅ DO - Send safe context
Sentry.captureException(error, {
  contexts: {
    user: {
      hasPassword: !!user.password,
      paymentMethod: 'credit_card', // Type only
      isAuthenticated: true,
    },
  },
});
```

### **2. Error Filtering**

```javascript
// Filter out noise
Sentry.init({
  ignoreErrors: [
    // Third-party errors
    /FBSDK/,
    /gtag/,

    // User cancelled actions
    'AbortError',
    'User cancelled',

    // Network errors (expected)
    'NetworkError',
    'Failed to fetch',
  ],

  beforeSend(event, hint) {
    // Don't send errors from bots
    if (event.request?.headers?.['user-agent']?.includes('bot')) {
      return null;
    }

    return event;
  },
});
```

### **3. Sampling in Production**

```javascript
// Don't send 100% of events in production (costly!)
Sentry.init({
  // Sample 10% of transactions
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,

  // Or use dynamic sampling
  tracesSampler: samplingContext => {
    // Sample 100% of errors
    if (samplingContext.transactionContext.name.includes('error')) {
      return 1.0;
    }

    // Sample 10% of normal requests
    return 0.1;
  },
});
```

### **4. Release Tracking**

```bash
# In package.json
"scripts": {
  "build": "next build",
  "sentry:release": "sentry-cli releases new $npm_package_version && sentry-cli releases finalize $npm_package_version"
}
```

### **5. Source Maps**

```javascript
// next.config.js
const nextConfig = {
  productionBrowserSourceMaps: true, // Enable source maps

  // Sentry webpack plugin (auto-configured by wizard)
  sentry: {
    hideSourceMaps: true, // Hide from production
    widenClientFileUpload: true,
  },
};
```

---

## 🧪 TESTING

### **Test Sentry Integration**

```javascript
// Create test error page
// pages/sentry-test.js (for testing only!)

'use client';

import * as Sentry from '@sentry/nextjs';

export default function SentryTest() {
  const testCaptureException = () => {
    try {
      throw new Error('Test error from Sentry Test Page');
    } catch (error) {
      Sentry.captureException(error);
      alert('Error sent to Sentry! Check your dashboard.');
    }
  };

  const testCaptureMessage = () => {
    Sentry.captureMessage('Test message from Sentry', 'info');
    alert('Message sent to Sentry!');
  };

  const testPerformance = () => {
    const transaction = Sentry.startTransaction({
      name: 'Test Transaction',
      op: 'test',
    });

    setTimeout(() => {
      transaction.finish();
      alert('Performance data sent to Sentry!');
    }, 1000);
  };

  const testUnhandledError = () => {
    // This will be caught by Sentry automatically
    throw new Error('Unhandled test error');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Sentry Integration Test</h1>

      <button onClick={testCaptureException}>Test captureException</button>

      <button onClick={testCaptureMessage}>Test captureMessage</button>

      <button onClick={testPerformance}>Test Performance Monitoring</button>

      <button onClick={testUnhandledError}>Test Unhandled Error</button>
    </div>
  );
}
```

**Test Checklist:**

- [ ] Click "Test captureException" → Check Sentry dashboard
- [ ] Click "Test captureMessage" → Check Sentry dashboard
- [ ] Click "Test Performance" → Check Performance tab
- [ ] Click "Test Unhandled Error" → Should see error
- [ ] Verify stack traces are readable
- [ ] Verify source maps working

---

## 📊 MONITORING & ALERTS

### **Setup Email Alerts**

1. Go to Sentry Dashboard
2. Settings → Alerts
3. Create Alert Rule:
   - Name: "High Error Rate"
   - Condition: "When an event is first seen"
   - Action: "Send email to team"

### **Alert Rules Examples**

```yaml
# High error rate alert
Name: High Error Rate
Condition: Number of errors > 100 in 1 hour
Actions:
  - Send email to: dev@baolongscrap.vn
  - Send Slack message to: #alerts

# Critical error alert
Name: Critical Error
Condition: Error level is fatal or critical
Actions:
  - Send email immediately
  - Create Jira ticket

# New error alert
Name: New Error Type
Condition: Error first seen
Actions:
  - Send email to: dev@baolongscrap.vn
```

### **Slack Integration**

1. Sentry → Settings → Integrations
2. Add Slack
3. Connect to your workspace
4. Configure alerts to go to #alerts channel

### **Dashboard Widgets**

Create dashboard with:

- ✅ Error rate graph
- ✅ Most common errors
- ✅ Affected users
- ✅ Performance metrics
- ✅ Release health

---

## 🚀 PERFORMANCE MONITORING

### **Enable Performance Monitoring**

```javascript
// sentry.client.config.js
Sentry.init({
  // ... other config

  // Performance monitoring
  tracesSampleRate: 0.1, // 10% of transactions

  integrations: [
    new Sentry.BrowserTracing({
      tracingOrigins: ['localhost', 'baolongscrap.vn', /^\//],

      // Custom instrumentation
      routingInstrumentation: Sentry.nextRouterInstrumentation,

      // Track specific operations
      traceFetch: true,
      traceXHR: true,
    }),
  ],
});
```

### **Custom Performance Tracking**

```javascript
// Track slow database queries
async function fetchContacts() {
  const transaction = Sentry.startTransaction({
    name: 'Fetch Contacts',
    op: 'db.query',
  });

  try {
    const span = transaction.startChild({
      op: 'db.query',
      description: 'SELECT * FROM contacts',
    });

    const contacts = await supabase.from('contacts').select('*');

    span.finish();

    // Add metrics
    transaction.setMeasurement('contacts_count', contacts.length);
    transaction.setStatus('ok');
  } catch (error) {
    transaction.setStatus('internal_error');
    throw error;
  } finally {
    transaction.finish();
  }
}
```

### **Web Vitals Integration**

```javascript
// src/app/layout.js
import { useReportWebVitals } from 'next/web-vitals';
import * as Sentry from '@sentry/nextjs';

export function WebVitalsReporter() {
  useReportWebVitals(metric => {
    // Send to Sentry
    Sentry.setMeasurement(metric.name, metric.value, 'millisecond');

    // Also send to analytics
    if (window.gtag) {
      window.gtag('event', metric.name, {
        value: Math.round(metric.value),
        metric_id: metric.id,
      });
    }
  });

  return null;
}
```

---

## 🔧 TROUBLESHOOTING

### **Common Issues**

#### **1. Errors not appearing in Sentry**

**Check:**

```bash
# Verify DSN is set
echo $NEXT_PUBLIC_SENTRY_DSN

# Check if Sentry is initialized
# Look for console message in browser
```

**Solution:**

```javascript
// Add debug mode
Sentry.init({
  debug: true, // See console logs
  // ...
});
```

#### **2. Source maps not working**

**Check:**

```bash
# Verify source maps uploaded
sentry-cli releases files VERSION list

# Check auth token
echo $SENTRY_AUTH_TOKEN
```

**Solution:**

```bash
# Re-upload source maps
npx @sentry/cli releases files VERSION upload-sourcemaps .next

# Or rebuild
npm run build
```

#### **3. Too many errors (rate limited)**

**Solution:**

```javascript
// Increase sample rate
Sentry.init({
  tracesSampleRate: 0.1, // Lower to 10%

  // Or use beforeSend to filter
  beforeSend(event) {
    // Only send critical errors
    if (event.level === 'error' || event.level === 'fatal') {
      return event;
    }
    return null;
  },
});
```

#### **4. Performance data not showing**

**Check:**

```javascript
// Verify performance enabled
Sentry.init({
  tracesSampleRate: 0.1, // Must be > 0
  integrations: [
    new Sentry.BrowserTracing(), // Must be included
  ],
});
```

---

## 📈 VERCEL DEPLOYMENT

### **Environment Variables on Vercel**

```bash
# Go to Vercel Dashboard
# Settings → Environment Variables

# Add these:
NEXT_PUBLIC_SENTRY_DSN = https://xxx@xxx.ingest.sentry.io/xxx
SENTRY_AUTH_TOKEN = your_token
NEXT_PUBLIC_SENTRY_ENVIRONMENT = production
SENTRY_RELEASE = 1.0.0
SENTRY_ORG = bao-long-scrap
SENTRY_PROJECT = baolongscrap-website
```

### **Automatic Deployment Integration**

```yaml
# .github/workflows/deploy.yml
name: Deploy with Sentry

on:
  push:
    branches: [master]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Create Sentry release
        uses: getsentry/action-release@v1
        env:
          SENTRY_AUTH_TOKEN: ${{ secrets.SENTRY_AUTH_TOKEN }}
          SENTRY_ORG: bao-long-scrap
          SENTRY_PROJECT: baolongscrap-website
        with:
          environment: production
          version: ${{ github.sha }}

      - name: Deploy to Vercel
        run: vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

## 📚 RESOURCES

### **Official Documentation**

- 📖 Sentry Docs: https://docs.sentry.io/
- 📖 Next.js Integration: https://docs.sentry.io/platforms/javascript/guides/nextjs/
- 📖 Performance Monitoring: https://docs.sentry.io/product/performance/

### **Dashboard Links**

- 🔗 Sentry Dashboard: https://sentry.io/
- 🔗 Organization: https://sentry.io/organizations/bao-long-scrap/
- 🔗 Project: https://sentry.io/organizations/bao-long-scrap/projects/baolongscrap-website/

### **CLI Commands**

```bash
# List releases
sentry-cli releases list

# View release details
sentry-cli releases info VERSION

# Upload source maps
sentry-cli releases files VERSION upload-sourcemaps .next

# Finalize release
sentry-cli releases finalize VERSION
```

---

## ✅ CHECKLIST

### **Setup Checklist**

- [ ] Create Sentry account
- [ ] Run `npx @sentry/wizard@latest -i nextjs`
- [ ] Add environment variables
- [ ] Update `.gitignore`
- [ ] Test with test page
- [ ] Verify errors appearing in dashboard
- [ ] Setup email alerts
- [ ] Configure Slack integration (optional)
- [ ] Enable performance monitoring
- [ ] Add to Vercel environment variables
- [ ] Remove test page from production

### **Production Checklist**

- [ ] Sample rate configured (10-20%)
- [ ] Sensitive data filtered
- [ ] Source maps working
- [ ] Alerts configured
- [ ] Team notified about Sentry
- [ ] Dashboard bookmarked
- [ ] Release tracking enabled

---

## 🎯 QUICK START

### **Minimal Setup (5 minutes)**

```bash
# 1. Install
npx @sentry/wizard@latest -i nextjs

# 2. Add DSN to .env.local
echo "NEXT_PUBLIC_SENTRY_DSN=your_dsn_here" >> .env.local

# 3. Test
# Create /sentry-test page and click test buttons

# 4. Deploy
git add .
git commit -m "feat: add Sentry error tracking"
git push

# 5. Add to Vercel
# Vercel Dashboard → Settings → Environment Variables
# Add NEXT_PUBLIC_SENTRY_DSN and SENTRY_AUTH_TOKEN

# Done! 🎉
```

---

## 💡 TIPS

### **Development vs Production**

```javascript
const isDev = process.env.NODE_ENV === 'development';

Sentry.init({
  // More verbose in development
  debug: isDev,

  // Sample 100% in dev, 10% in prod
  tracesSampleRate: isDev ? 1.0 : 0.1,

  // More filtering in production
  beforeSend: isDev ? event => event : filterProductionErrors,
});
```

### **Team Workflow**

1. **Developer**: Code → Push → Deploy
2. **Sentry**: Auto-detect errors → Create issue
3. **Team**: Get alert → Investigate → Fix
4. **Deploy**: Fix deployed → Sentry marks as resolved
5. **Monitor**: Verify error gone → Close issue

---

**Created**: October 7, 2025  
**Status**: Ready to implement  
**Time to setup**: 30 minutes  
**Value**: ⭐⭐⭐⭐⭐

🚀 **Let's get started with Sentry!**
