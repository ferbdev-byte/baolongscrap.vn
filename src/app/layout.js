import './globals.css';
import '../styles/mobile-optimization.css';
import 'font-awesome/css/font-awesome.min.css';
import { cx } from '@/src/utils';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import AnalyticsProvider from '@/src/components/Analytics/AnalyticsProvider';
import dynamic from 'next/dynamic';

const ContactChatWidget = dynamic(() => import('@/src/components/Shared/ContactChatWidget'), {
  ssr: false, // Widget chat không cần load trên server
});
import Header from '@/src/components/Header';
import Footer from '../components/Footer';
import siteMetadata from '../utils/siteMetaData';
import { Suspense } from 'react';
import LoadingSpinner from '@/src/components/LoadingSpinner';
import LazyScriptLoader from '@/src/components/Shared/LazyScriptLoader';
import {
  OrganizationStructuredData,
  WebsiteStructuredData,
} from '@/src/components/SEO/StructuredData';
import ResourcePreloader from '@/src/components/SEO/ResourcePreloader';
import PerformanceMonitor from '@/src/components/Performance/PerformanceMonitor';
import ServiceWorkerRegistration from '@/src/components/ServiceWorkerRegistration';
import { criticalCSS } from '../styles/critical';
import DeferredResources from '../components/Performance/DeferredResources';
import BackgroundCanvas from '@/src/components/Three/BackgroundCanvas';
import { criticalStyles } from '../utils/criticalCSS';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-in',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: false, // Reduce CLS
  weight: ['400', '500', '600', '700'], // Only load needed weights
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-jakarta',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: false,
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    template: `%s | ${siteMetadata.title}`,
    default: siteMetadata.title,
  },
  description: siteMetadata.description,
  keywords: ['tieu huy tai lieu', 'bao long scrap', 'huy tai lieu', 'thu mua phe lieu', 'tai che'],
  authors: [{ name: 'Bao Long Scrap' }],
  creator: 'Bao Long Scrap',
  publisher: 'Bao Long Scrap',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.title,
    images: [
      {
        url: siteMetadata.socialBanner,
        width: 1200,
        height: 630,
        alt: siteMetadata.title,
      },
    ],
    locale: 'vi_VN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMetadata.title,
    description: siteMetadata.description,
    creator: '@baolongscrap',
    images: [siteMetadata.socialBanner],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  alternates: {
    canonical: siteMetadata.siteUrl,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className="dark scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no"
        />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />

        {/* Mobile optimization meta tags */}
        <meta name="format-detection" content="telephone=yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Bảo Long Scrap" />

        {/* Preconnect for critical external origins */}
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://api.emailjs.com" />

        {/* DNS prefetch for additional performance */}
        <link rel="dns-prefetch" href="https://www.facebook.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com" />

        {/* Aggressive preloading for critical resources */}
        <link
          rel="preload"
          href="/logo-baolongscrap.png"
          as="image"
          type="image/png"
          fetchPriority="high"
        />

        {/* Font optimization is handled by next/font/google */}

        {/* Resource hints for better mobile performance */}
        <link rel="prefetch" href="/contact" />
        <link rel="prefetch" href="/about" />
        <link rel="prefetch" href="/blog" />

        {/* Critical CSS for faster above-the-fold rendering */}
        <style dangerouslySetInnerHTML={{ __html: criticalCSS }} />

        {/* Mobile-specific critical CSS should be imported in JS */}

        {/* Ultra-performance critical styles injection */}
        <style dangerouslySetInnerHTML={{ __html: criticalStyles }} />

        {/* Meta tag for Google Analytics verification */}
        <meta name="google-analytics" content={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />

        {/* Enhanced Structured Data for SEO - KHÔNG ảnh hưởng thiết kế */}
        <OrganizationStructuredData />
        <WebsiteStructuredData />

        {/* Resource Preloader for Performance - KHÔNG ảnh hưởng thiết kế */}
        <ResourcePreloader
          heroImage="/hero-baolongscrap.jpg"
          priorityImages={[
            { src: '/logo-baolongscrap.png', type: 'image/png' },
            { src: '/favicon.ico', type: 'image/x-icon' },
          ]}
        />

        {/* Google Analytics - moved to head for better detection */}
        {/* Temporarily commented out due to import issues
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
        */}
      </head>
      <body
        className={cx(
          inter.variable,
          jakarta.variable,
          'font-jakarta bg-background',
          'antialiased text-rendering-optimizelegibility text-foreground',
          'min-h-screen flex flex-col'
        )}
        suppressHydrationWarning={true}
      >
        <BackgroundCanvas />

        <Suspense fallback={<LoadingSpinner />}>
          <Header />
        </Suspense>

        <main
          id="main-content"
          className="flex-1 relative pt-16 sm:pt-20 md:pt-24 lg:pt-28 [&:has(.admin-root)]:pt-0"
          role="main"
          aria-label="Nội dung chính"
        >
          <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        {/* Performance Monitoring - KHÔNG ảnh hưởng UI */}
        <PerformanceMonitor />

        {/* Service Worker Registration - KHÔNG ảnh hưởng UI */}
        <ServiceWorkerRegistration />

        {/* Deferred Resources Loading - KHÔNG ảnh hưởng UI */}
        <DeferredResources />

        {/* Lazy load all scripts for better performance */}
        <LazyScriptLoader />

        {/* Google Analytics 4 - Track user behavior and performance */}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
            <AnalyticsProvider measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
          </>
        )}

        {/* Vercel Speed Insights - Real User Monitoring */}
        <SpeedInsights />

        {/* Contact & Chat Widget with Tawk.to AI */}
        <ContactChatWidget />
      </body>
    </html>
  );
}
