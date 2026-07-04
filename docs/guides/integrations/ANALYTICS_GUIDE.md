# 📊 Google Analytics 4 - Setup & Usage Guide

## 🎯 Overview

Website này sử dụng **Google Analytics 4 (GA4)** để theo dõi hành vi người dùng, hiệu suất website, và đo lường conversions. Hệ thống tuân thủ GDPR/CCPA với cookie consent banner.

## 🚀 Setup Instructions

### 1. Create GA4 Property

1. Truy cập [Google Analytics](https://analytics.google.com/)
2. Click **Admin** → **Create Property**
3. Nhập tên property: `Bảo Long Scrap`
4. Chọn timezone: `(GMT+07:00) Vietnam Time - Ho Chi Minh`
5. Chọn currency: `Vietnamese Dong (₫)`
6. Click **Next** → Chọn business category: `Industrial & Manufacturing`
7. Click **Create** → Agree to terms

### 2. Get Measurement ID

1. Trong property mới tạo, click **Data Streams**
2. Click **Add Stream** → Select **Web**
3. Nhập URL: `https://baolongscrap.vn`
4. Click **Create Stream**
5. Copy **Measurement ID** (format: `G-XXXXXXXXXX`)

### 3. Configure Environment Variables

Thêm Measurement ID vào file `.env.local`:

```bash
# Google Analytics 4
NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"
```

**⚠️ Important:** Restart development server sau khi thêm env variable.

### 4. Verify Installation

1. **Development Mode:**

   ```bash
   npm run dev
   ```

   - Mở website: http://localhost:3000
   - Mở Chrome DevTools → Console
   - Tìm messages từ Google Analytics

2. **GA4 DebugView:**
   - Vào GA4 → **Configure** → **DebugView**
   - Sẽ thấy real-time events từ development

3. **Production Verification:**
   - Deploy lên production
   - Vào GA4 → **Reports** → **Realtime**
   - Click vào website và xem real-time users

## 📈 Tracked Events

### Automatic Events

Các events này được track tự động:

| Event Name      | Description              | When Triggered         |
| --------------- | ------------------------ | ---------------------- |
| `page_view`     | Người dùng xem trang     | Mỗi khi route thay đổi |
| `first_visit`   | Lần đầu truy cập         | Người dùng mới         |
| `session_start` | Bắt đầu session          | Session mới            |
| `CLS`           | Cumulative Layout Shift  | Web Vitals             |
| `FID`           | First Input Delay        | Web Vitals             |
| `LCP`           | Largest Contentful Paint | Web Vitals             |
| `FCP`           | First Contentful Paint   | Web Vitals             |
| `TTFB`          | Time to First Byte       | Web Vitals             |

### Custom Events

Các events được track thủ công trong code:

#### 1. Button Clicks

```javascript
import { trackButtonClick } from '@/src/lib/analytics';

trackButtonClick('contact_button', {
  location: 'homepage',
  service: 'tieu-huy-tai-lieu',
});
```

**Tracked Buttons:**

- Contact popup open/close
- CTA buttons trong homepage
- Service buttons

#### 2. Phone Clicks

```javascript
import { trackPhoneClick } from '@/src/lib/analytics';

trackPhoneClick('+84876789252', 'header');
```

**Tracked Locations:**

- Header
- Footer
- Contact popup
- Floating phone button

#### 3. Email Clicks

```javascript
import { trackEmailClick } from '@/src/lib/analytics';

trackEmailClick('info@baolongscrap.vn', 'footer');
```

#### 4. Form Submissions

```javascript
import { trackFormSubmission } from '@/src/lib/analytics';

trackFormSubmission('contact_form', {
  service_type: 'tieu-huy-tai-lieu',
  has_phone: true,
});
```

#### 5. Blog Views

```javascript
import { trackBlogView } from '@/src/lib/analytics';

trackBlogView('Quy trình tiêu hủy tài liệu', 'quy-trinh-tieu-huy-tai-lieu', 'huong-dan');
```

#### 6. Service Views

```javascript
import { trackServiceView } from '@/src/lib/analytics';

trackServiceView('Tiêu hủy tài liệu', 'Dịch vụ chính');
```

#### 7. External Link Clicks

```javascript
import { trackExternalLink } from '@/src/lib/analytics';

trackExternalLink('https://facebook.com/baolongscrap', 'Facebook');
```

#### 8. Conversions

```javascript
import { trackConversion } from '@/src/lib/analytics';

trackConversion('contact_form_submit', 0, 'VND');
```

## 🎯 Setup Conversions in GA4

### 1. Mark Events as Conversions

1. Vào GA4 → **Configure** → **Events**
2. Tìm các events sau và mark as conversion:
   - `form_submission`
   - `phone_click`
   - `email_click`
   - `conversion`

### 2. Create Custom Conversions

1. Click **Create Event**
2. Setup custom conversions:

**Contact Form Completion:**

- Event name: `contact_complete`
- Matching conditions:
  - `event_name` equals `form_submission`
  - `form_type` equals `contact`

**Quote Request:**

- Event name: `quote_request`
- Matching conditions:
  - `event_name` equals `form_submission`
  - `form_type` equals `quote`

### 3. Setup Goals

1. Vào **Configure** → **Conversions**
2. Thêm các goals:
   - Contact Form Submissions: 10 points
   - Phone Calls: 15 points
   - Email Clicks: 5 points

## 🔒 Privacy & GDPR Compliance

### Cookie Consent Banner

Website có cookie consent banner tuân thủ GDPR:

- **Accept:** Load Analytics và track events
- **Reject:** Không load Analytics, không track
- **Preference:** Lưu trong localStorage

### Cookie Consent Implementation

```javascript
// In layout.js
<CookieConsent />
```

**How it works:**

1. User vào website lần đầu → Hiện banner
2. User chọn Accept → `analytics_storage: granted`
3. User chọn Reject → `analytics_storage: denied`
4. Preference lưu trong `localStorage('cookie-consent')`

### Data Collected

**Personal Data:** KHÔNG

- Không collect email, phone, tên
- Chỉ collect anonymous usage data

**Analytics Data:**

- Page views
- Button clicks
- Navigation patterns
- Performance metrics
- Device type (không có IP address)

## 📊 Viewing Reports

### Realtime Reports

```
GA4 → Reports → Realtime
```

- Active users right now
- Events happening in real-time
- Pages being viewed

### Traffic Reports

```
GA4 → Reports → Acquisition → Traffic acquisition
```

- Nguồn traffic (Organic, Direct, Referral)
- Landing pages
- Exit pages

### Engagement Reports

```
GA4 → Reports → Engagement → Events
```

- Top events
- Event count
- Users triggering events

### Conversion Reports

```
GA4 → Reports → Engagement → Conversions
```

- Conversion count by event
- Conversion rate
- User journey to conversion

## 🛠️ Custom Reports

### 1. Service Performance Report

**Dimensions:**

- `service_name`
- `page_path`

**Metrics:**

- `event_count` (where event_name = 'service_view')
- `conversions`

### 2. CTA Performance Report

**Dimensions:**

- `button_name`
- `location`

**Metrics:**

- `event_count` (where event_name = 'button_click')
- `click_through_rate`

### 3. Web Vitals Report

**Dimensions:**

- `event_name` (CLS, FID, LCP, FCP, TTFB)

**Metrics:**

- `average_value`
- `75th_percentile`

## 🔍 Debugging

### Check if GA4 is Loaded

```javascript
// In browser console
if (window.gtag) {
  console.log('✅ GA4 is loaded');
} else {
  console.log('❌ GA4 is NOT loaded');
}
```

### Check Current Consent State

```javascript
// In browser console
console.log(localStorage.getItem('cookie-consent'));
// Should return: 'accepted' or 'rejected' or null
```

### Test Event Tracking

```javascript
// In browser console
import { trackEvent } from '@/src/lib/analytics';

trackEvent('test_event', {
  test_param: 'hello',
});
```

### Enable Debug Mode

Add to `.env.local`:

```bash
NEXT_PUBLIC_GA_DEBUG=true
```

Then check Console for detailed logs.

## 🚨 Troubleshooting

### Events Not Showing in GA4

**Problem:** Events không xuất hiện trong GA4 DebugView

**Solutions:**

1. Check Measurement ID trong `.env.local`
2. Restart dev server: `npm run dev`
3. Clear browser cache
4. Check cookie consent (Accept cookies)
5. Verify `window.gtag` exists in Console

### Cookie Consent Not Working

**Problem:** Banner không hiện hoặc không save preference

**Solutions:**

1. Clear localStorage: `localStorage.clear()`
2. Reload page
3. Check if `CookieConsent` component is rendered
4. Check browser console for errors

### Web Vitals Not Tracked

**Problem:** CLS, FID, LCP không hiện trong GA4

**Solutions:**

1. Verify `web-vitals` package installed
2. Check `WebVitalsTracker` component rendered
3. Wait for page interaction (FID only fires on interaction)
4. Check Network tab for GA4 requests

## 📚 Resources

- [GA4 Documentation](https://support.google.com/analytics/answer/9304153)
- [GA4 Events Reference](https://support.google.com/analytics/answer/9267735)
- [Web Vitals](https://web.dev/vitals/)
- [@next/third-parties Docs](https://nextjs.org/docs/app/building-your-application/optimizing/third-party-libraries)

## 🎓 Best Practices

### 1. Naming Conventions

Use snake_case for events:

```javascript
✅ trackEvent('form_submission')
❌ trackEvent('formSubmission')
❌ trackEvent('form-submission')
```

### 2. Event Parameters

Keep consistent parameter names:

```javascript
trackEvent('button_click', {
  button_name: 'contact', // ✅ snake_case
  location: 'homepage', // ✅ lowercase
  service_type: 'tieu-huy', // ✅ kebab-case for IDs
});
```

### 3. Don't Over-Track

Track meaningful events only:

```javascript
✅ trackButtonClick('main_cta')
❌ trackButtonClick('hover_effect')
❌ trackButtonClick('animation_complete')
```

### 4. Test Before Production

Always test trong DebugView trước khi deploy:

1. Local testing → DebugView
2. Staging testing → DebugView
3. Production deploy → Realtime Reports

## 🔄 Integration with Sentry

Analytics và Sentry work together:

- **Sentry:** Track errors and exceptions
- **Analytics:** Track user behavior and performance

Example: Track errors in both:

```javascript
import { trackError } from '@/src/lib/analytics';
import * as Sentry from '@sentry/nextjs';

try {
  // Some code
} catch (error) {
  // Send to Sentry for detailed debugging
  Sentry.captureException(error);

  // Track in Analytics for business metrics
  trackError(error.message, 'checkout_page', true);
}
```

## 📈 Next Steps

1. ✅ Setup GA4 property và get Measurement ID
2. ✅ Add to `.env.local`
3. ✅ Test trong DebugView
4. ✅ Mark important events as conversions
5. ✅ Create custom reports
6. ✅ Setup alerts for critical metrics
7. ✅ Deploy to production
8. ✅ Monitor và optimize

---

**Maintained by:** Bảo Long Scrap Development Team  
**Last Updated:** October 7, 2025  
**Version:** 1.0.0
