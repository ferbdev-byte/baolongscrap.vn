'use client'

// Function to track events
export const trackEvent = (eventName, parameters = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      event_category: parameters.category || 'engagement',
      event_label: parameters.label || '',
      value: parameters.value || 0,
      ...parameters
    });
  }
};

// Track page views
export const trackPageView = (url, title) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
      page_title: title,
      page_location: url,
    });
  }
};

// Track blog post clicks
export const trackBlogClick = (blogTitle, blogUrl) => {
  trackEvent('blog_click', {
    category: 'blog',
    label: blogTitle,
    custom_parameters: {
      blog_title: blogTitle,
      blog_url: blogUrl
    }
  });
};

// Track contact form submissions
export const trackContactForm = (formType = 'general') => {
  trackEvent('contact_form_submit', {
    category: 'form',
    label: formType,
    value: 1
  });
};

// Track service clicks
export const trackServiceClick = (serviceName) => {
  trackEvent('service_click', {
    category: 'services',
    label: serviceName
  });
};

// Track phone number clicks
export const trackPhoneClick = () => {
  trackEvent('phone_click', {
    category: 'contact',
    label: 'phone_number'
  });
};

// Track email clicks
export const trackEmailClick = () => {
  trackEvent('email_click', {
    category: 'contact',
    label: 'email'
  });
};
