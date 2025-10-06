/**
 * Google Analytics 4 Utility Functions
 *
 * Provides helper functions for tracking events, conversions, and user interactions
 * Compatible with Next.js 13+ App Router and @next/third-parties
 */

/**
 * Track a custom event to Google Analytics
 * @param {string} eventName - The name of the event (e.g., 'button_click', 'form_submit')
 * @param {Object} eventParams - Additional parameters for the event
 * @example
 * trackEvent('contact_button_click', { location: 'homepage', service: 'tieu-huy-tai-lieu' })
 */
export const trackEvent = (eventName, eventParams = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      ...eventParams,
      timestamp: new Date().toISOString(),
    });
  }
};

/**
 * Track page view (automatically handled by @next/third-parties, but can be called manually)
 * @param {string} url - The page URL
 * @param {string} title - The page title
 */
export const trackPageView = (url, title) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: url,
      page_title: title,
    });
  }
};

/**
 * Track button clicks (CTA tracking)
 * @param {string} buttonName - The button identifier
 * @param {Object} additionalData - Extra context about the click
 */
export const trackButtonClick = (buttonName, additionalData = {}) => {
  trackEvent('button_click', {
    button_name: buttonName,
    ...additionalData,
  });
};

/**
 * Track contact form submissions
 * @param {string} formType - Type of form (e.g., 'contact', 'quote')
 * @param {Object} formData - Non-sensitive form data for context
 */
export const trackFormSubmission = (formType, formData = {}) => {
  trackEvent('form_submission', {
    form_type: formType,
    ...formData,
  });
};

/**
 * Track phone number clicks
 * @param {string} phoneNumber - The phone number clicked
 * @param {string} location - Where on the site the click occurred
 */
export const trackPhoneClick = (phoneNumber, location = '') => {
  trackEvent('phone_click', {
    phone_number: phoneNumber,
    location: location,
  });
};

/**
 * Track email clicks
 * @param {string} email - The email address clicked
 * @param {string} location - Where on the site the click occurred
 */
export const trackEmailClick = (email, location = '') => {
  trackEvent('email_click', {
    email: email,
    location: location,
  });
};

/**
 * Track external link clicks
 * @param {string} url - The external URL
 * @param {string} linkText - The link text or identifier
 */
export const trackExternalLink = (url, linkText = '') => {
  trackEvent('external_link_click', {
    url: url,
    link_text: linkText,
  });
};

/**
 * Track blog post views
 * @param {string} postTitle - The blog post title
 * @param {string} postSlug - The blog post slug
 * @param {string} category - The post category
 */
export const trackBlogView = (postTitle, postSlug, category = '') => {
  trackEvent('blog_view', {
    post_title: postTitle,
    post_slug: postSlug,
    category: category,
  });
};

/**
 * Track service page views
 * @param {string} serviceName - The service name
 * @param {string} serviceCategory - The service category
 */
export const trackServiceView = (serviceName, serviceCategory = '') => {
  trackEvent('service_view', {
    service_name: serviceName,
    service_category: serviceCategory,
  });
};

/**
 * Track search queries
 * @param {string} searchTerm - The search term used
 * @param {number} resultsCount - Number of results found
 */
export const trackSearch = (searchTerm, resultsCount = 0) => {
  trackEvent('search', {
    search_term: searchTerm,
    results_count: resultsCount,
  });
};

/**
 * Track conversions (goal completions)
 * @param {string} conversionName - Name of the conversion
 * @param {number} value - Optional monetary value
 * @param {string} currency - Currency code (default: VND)
 */
export const trackConversion = (conversionName, value = 0, currency = 'VND') => {
  trackEvent('conversion', {
    conversion_name: conversionName,
    value: value,
    currency: currency,
  });
};

/**
 * Track Web Vitals (Core Web Vitals for performance monitoring)
 * @param {Object} metric - Web Vital metric object
 */
export const trackWebVital = metric => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', metric.name, {
      event_category: 'Web Vitals',
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_label: metric.id,
      non_interaction: true,
    });
  }
};

/**
 * Track errors (complement to Sentry)
 * @param {string} errorMessage - The error message
 * @param {string} errorLocation - Where the error occurred
 * @param {boolean} isFatal - Whether the error is fatal
 */
export const trackError = (errorMessage, errorLocation = '', isFatal = false) => {
  trackEvent('error', {
    error_message: errorMessage,
    error_location: errorLocation,
    is_fatal: isFatal,
  });
};

/**
 * Set user properties (for segmentation)
 * @param {Object} properties - User properties to set
 */
export const setUserProperties = properties => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('set', 'user_properties', properties);
  }
};
