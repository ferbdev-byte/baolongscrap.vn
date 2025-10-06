'use client';
import { useEffect } from 'react';
import Script from 'next/script';

/**
 * Lazy Script Loader - Load scripts only when needed
 * Tối ưu performance bằng cách defer loading các script nặng
 */
const LazyScriptLoader = () => {
  useEffect(() => {
    // Load performance monitoring chỉ khi cần
    const shouldLoadPerfMonitor =
      process.env.NODE_ENV === 'development' || localStorage.getItem('perf-monitor') === 'true';

    if (shouldLoadPerfMonitor) {
      import('../../utils/performance.js')
        .then(({ initializePerformanceMonitoring }) => {
          initializePerformanceMonitoring();
        })
        .catch(console.error);
    }
  }, []);

  return (
    <>
      {/* Analytics Scripts - Load after interactive */}
      {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                page_title: document.title,
                page_location: window.location.href,
              });
            `}
          </Script>
        </>
      )}

      {/* GTM Script - Load after interactive */}
      {process.env.NEXT_PUBLIC_GTM_ID && (
        <>
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');
            `}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        </>
      )}

      {/* Moment.js from giatuidana.com - Load after interactive */}
      <Script src="https://giatuidana.com/scripts/moment.min.js" strategy="afterInteractive" />

      {/* Other third-party scripts can be added here */}
    </>
  );
};

export default LazyScriptLoader;
