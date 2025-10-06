/**
 * Google Analytics 4 Utility Functions
 * 
 * Provides helper functions for tracking events, conversions, and user interactions
 * Compatible with Next.js 13+ App Router and @next/third-parties
 */

import type {
  EventParams,
  ButtonClickParams,
  PhoneClickParams,
  EmailClickParams,
  FormSubmissionParams,
  BlogViewParams,
  ServiceViewParams,
  SearchParams,
  ConversionParams,
  WebVitalMetric,
  ErrorTrackingParams,
  UserProperties,
} from '@/src/types/analytics'

/**
 * Track a custom event to Google Analytics
 */
export const trackEvent = (eventName: string, eventParams: EventParams = {}): void => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      ...eventParams,
      timestamp: new Date().toISOString(),
    })
  }
}

/**
 * Track page view (automatically handled by @next/third-parties, but can be called manually)
 */
export const trackPageView = (url: string, title: string): void => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: url,
      page_title: title,
    })
  }
}

/**
 * Track button clicks (CTA tracking)
 */
export const trackButtonClick = (
  buttonName: string,
  additionalData: Omit<ButtonClickParams, 'button_name'> = {}
): void => {
  trackEvent('button_click', {
    button_name: buttonName,
    ...additionalData,
  })
}

/**
 * Track contact form submissions
 */
export const trackFormSubmission = (
  formType: string,
  formData: Omit<FormSubmissionParams, 'form_type'> = {}
): void => {
  trackEvent('form_submission', {
    form_type: formType,
    ...formData,
  })
}

/**
 * Track phone number clicks
 */
export const trackPhoneClick = (phoneNumber: string, location: string = ''): void => {
  const params: PhoneClickParams = {
    phone_number: phoneNumber,
    location: location,
  }
  trackEvent('phone_click', params)
}

/**
 * Track email clicks
 */
export const trackEmailClick = (email: string, location: string = ''): void => {
  const params: EmailClickParams = {
    email: email,
    location: location,
  }
  trackEvent('email_click', params)
}

/**
 * Track external link clicks
 */
export const trackExternalLink = (url: string, linkText: string = ''): void => {
  trackEvent('external_link_click', {
    url: url,
    link_text: linkText,
  })
}

/**
 * Track blog post views
 */
export const trackBlogView = (
  postTitle: string,
  postSlug: string,
  category: string = ''
): void => {
  const params: BlogViewParams = {
    post_title: postTitle,
    post_slug: postSlug,
    category: category,
  }
  trackEvent('blog_view', params)
}

/**
 * Track service page views
 */
export const trackServiceView = (
  serviceName: string,
  serviceCategory: string = ''
): void => {
  const params: ServiceViewParams = {
    service_name: serviceName,
    service_category: serviceCategory,
  }
  trackEvent('service_view', params)
}

/**
 * Track search queries
 */
export const trackSearch = (searchTerm: string, resultsCount: number = 0): void => {
  const params: SearchParams = {
    search_term: searchTerm,
    results_count: resultsCount,
  }
  trackEvent('search', params)
}

/**
 * Track conversions (goal completions)
 */
export const trackConversion = (
  conversionName: string,
  value: number = 0,
  currency: string = 'VND'
): void => {
  const params: ConversionParams = {
    conversion_name: conversionName,
    value: value,
    currency: currency,
  }
  trackEvent('conversion', params)
}

/**
 * Track Web Vitals (Core Web Vitals for performance monitoring)
 */
export const trackWebVital = (metric: WebVitalMetric): void => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', metric.name, {
      event_category: 'Web Vitals',
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_label: metric.id,
      non_interaction: true,
    })
  }
}

/**
 * Track errors (complement to Sentry)
 */
export const trackError = (
  errorMessage: string,
  errorLocation: string = '',
  isFatal: boolean = false
): void => {
  const params: ErrorTrackingParams = {
    error_message: errorMessage,
    error_location: errorLocation,
    is_fatal: isFatal,
  }
  trackEvent('error', params)
}

/**
 * Set user properties (for segmentation)
 */
export const setUserProperties = (properties: UserProperties): void => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('set', 'user_properties', properties)
  }
}
