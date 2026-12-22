import './globals.css';
import '../styles/mobile-optimization.css';
import '../styles/site.css';
import { Be_Vietnam_Pro } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import AnalyticsProvider from '@/src/components/Analytics/AnalyticsProvider';
import SiteHeader from '@/src/components/Site/SiteHeader';
import SiteFooter from '@/src/components/Site/SiteFooter';
import CallBar from '@/src/components/Site/CallBar';
import ConTro from '@/src/components/Site/fx/ConTro';
import ChuyenTrang from '@/src/components/Site/fx/ChuyenTrang';
import siteMetadata from '../utils/siteMetaData';
import LazyScriptLoader from '@/src/components/Shared/LazyScriptLoader';
import {
  OrganizationStructuredData,
  WebsiteStructuredData,
} from '@/src/components/SEO/StructuredData';
import PerformanceMonitor from '@/src/components/Performance/PerformanceMonitor';
import ServiceWorkerRegistration from '@/src/components/ServiceWorkerRegistration';
import DeferredResources from '../components/Performance/DeferredResources';

// The one typeface of the site: three weights, full Vietnamese marks
const font = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '600', '800'],
  display: 'swap',
  variable: '--font-bvp',
  fallback: ['system-ui', 'arial'],
});

export const metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    template: '%s | Bảo Long Scrap',
    default: siteMetadata.title,
  },
  description: siteMetadata.description,
  keywords: ['tieu huy tai lieu', 'bao long scrap', 'huy tai lieu', 'thu mua phe lieu', 'tai che'],
  authors: [{ name: 'Bảo Long Scrap' }],
  creator: 'Bảo Long Scrap',
  publisher: 'Bảo Long Scrap',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: 'Bảo Long Scrap',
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
};

// One viewport tag, from Next; pinch zoom stays allowed (user-scalable=no is an accessibility failure)
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#104028',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${font.variable} scroll-smooth`}>
      <head>
        {/* Mobile optimization meta tags (format-detection comes from metadata.formatDetection) */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Bảo Long Scrap" />

        {/* Preconnect only when the GA scripts below are actually loaded; no page loads Facebook or cdnjs scripts */}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <link rel="preconnect" href="https://www.google-analytics.com" />
            <link rel="preconnect" href="https://www.googletagmanager.com" />
          </>
        )}

        <OrganizationStructuredData />
        <WebsiteStructuredData />
      </head>
      <body suppressHydrationWarning={true}>
        <a className="bo-qua" href="#noi-dung">
          Chuyển đến nội dung chính
        </a>
        <SiteHeader />

        {/* No Suspense here: it made every page stream, so a missing post answered 200 instead of 404 */}
        <main id="noi-dung">{children}</main>

        <SiteFooter />
        <CallBar />
        <ConTro />
        <ChuyenTrang />

        <PerformanceMonitor />
        <ServiceWorkerRegistration />
        <DeferredResources />
        <LazyScriptLoader />

        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <>
            <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
            <AnalyticsProvider measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
          </>
        )}

        <SpeedInsights />
      </body>
    </html>
  );
}
