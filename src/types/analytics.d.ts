/**
 * Google Analytics 4 Types
 */

export interface GtagEvent {
  event: string
  [key: string]: any
}

export interface EventParams {
  [key: string]: string | number | boolean | undefined
}

export interface PageViewParams {
  page_path: string
  page_title: string
}

export interface ButtonClickParams extends EventParams {
  button_name: string
  location?: string
}

export interface PhoneClickParams extends EventParams {
  phone_number: string
  location?: string
}

export interface EmailClickParams extends EventParams {
  email: string
  location?: string
}

export interface FormSubmissionParams extends EventParams {
  form_type: string
  [key: string]: any
}

export interface BlogViewParams extends EventParams {
  post_title: string
  post_slug: string
  category?: string
}

export interface ServiceViewParams extends EventParams {
  service_name: string
  service_category?: string
}

export interface SearchParams extends EventParams {
  search_term: string
  results_count?: number
}

export interface ConversionParams extends EventParams {
  conversion_name: string
  value?: number
  currency?: string
}

export interface WebVitalMetric {
  name: 'CLS' | 'FID' | 'LCP' | 'FCP' | 'TTFB'
  value: number
  id: string
  rating?: 'good' | 'needs-improvement' | 'poor'
}

export interface ErrorTrackingParams extends EventParams {
  error_message: string
  error_location?: string
  is_fatal?: boolean
}

export interface UserProperties {
  [key: string]: string | number | boolean
}

/**
 * Window gtag function type
 */
declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'set',
      targetId: string,
      params?: EventParams | UserProperties
    ) => void
    dataLayer?: any[]
  }
}

export {}
