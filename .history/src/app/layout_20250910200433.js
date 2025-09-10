import "./globals.css";
import { cx } from "@/src/utils";
import { Inter, Manrope } from "next/font/google";
import Header from "@/src/components/Header";
import Footer from "../components/Footer";
import siteMetadata from "../utils/siteMetaData";
import Script from "next/script";
import { Suspense } from "react";
import LoadingSpinner from "@/src/components/LoadingSpinner";
import GoogleAnalytics from "@/src/components/Analytics/GoogleAnalytics";
import GoogleTagManager from "@/src/components/Analytics/GoogleTagManager";
import AnalyticsTracker from "@/src/components/AnalyticsTracker";
import AnalyticsButton from "@/src/components/AnalyticsButton";
import RealTimeCounter from "@/src/components/RealTimeCounter";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-in",
  preload: true,
  fallback: ['system-ui', 'arial']
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap", 
  variable: "--font-mr",
  preload: true,
  fallback: ['system-ui', 'arial']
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
      }
    ],
    locale: "vi_VN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    creator: "@baolongscrap",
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
    <html lang="vi" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        {/* Meta tag for Google Analytics verification */}
        <meta name="google-analytics" content={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        
        {/* Google Analytics - moved to head for better detection */}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </head>
      <body
        className={cx(
          inter.variable,
          manrope.variable,
          "font-mr bg-light dark:bg-dark",
          "antialiased text-rendering-optimizelegibility",
          "min-h-screen flex flex-col"
        )}
        suppressHydrationWarning={true}
      >
        
        <Suspense fallback={<LoadingSpinner />}>
          <Header />
        </Suspense>
        
        <main className="flex-1 relative pt-16 sm:pt-20 md:pt-24 lg:pt-28">
          <Suspense fallback={<LoadingSpinner />}>
            {children}
          </Suspense>
        </main>
        
        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        {/* Google Tag Manager */}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <GoogleTagManager GTM_ID={process.env.NEXT_PUBLIC_GTM_ID} />
        )}

        {/* Local Analytics Tracker - Temporarily disabled for debugging */}
        {/* <AnalyticsTracker /> */}
        
        {/* Real-time Counter - Temporarily disabled for debugging */}
        {/* <RealTimeCounter /> */}
        
        {/* Analytics Dashboard Button - Temporarily disabled for debugging */}
        {/* <AnalyticsButton /> */}
      </body>
    </html>
  );
}
