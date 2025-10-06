/**
 * Environment Variables Type Definitions
 */

declare namespace NodeJS {
  interface ProcessEnv {
    // Supabase
    NEXT_PUBLIC_SUPABASE_URL: string
    NEXT_PUBLIC_SUPABASE_ANON_KEY: string
    SUPABASE_SERVICE_ROLE_KEY: string

    // Email Service
    RESEND_API_KEY: string
    EMAIL_FROM: string
    EMAIL_TO: string

    // Sentry
    NEXT_PUBLIC_SENTRY_DSN: string
    SENTRY_ORG: string
    SENTRY_PROJECT: string
    NEXT_PUBLIC_SENTRY_ENVIRONMENT: 'development' | 'staging' | 'production'
    SENTRY_AUTH_TOKEN?: string

    // Google Analytics
    NEXT_PUBLIC_GA_MEASUREMENT_ID: string
    NEXT_PUBLIC_GA_DEBUG?: string

    // Google Tag Manager (Optional)
    NEXT_PUBLIC_GTM_ID?: string

    // Site Configuration
    NEXT_PUBLIC_SITE_URL: string
    NEXT_PUBLIC_SITE_NAME: string
    NEXT_PUBLIC_PHONE: string
    NEXT_PUBLIC_EMAIL: string

    // Next.js
    NODE_ENV: 'development' | 'production' | 'test'
    ANALYZE?: string
  }
}

export {}
