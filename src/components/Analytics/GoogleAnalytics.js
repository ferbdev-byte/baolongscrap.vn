'use client'
import Script from 'next/script'

const GoogleAnalytics = ({ GA_MEASUREMENT_ID }) => {
  return (
    <>
      {/* Google Analytics gtag.js */}
      <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script
        id="google-analytics"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_title: document.title,
              page_location: window.location.href,
            });
            
            // Debug log
            console.log('📊 Google Analytics loaded with ID: ${GA_MEASUREMENT_ID}');
            
            // Notify parent window that GA is loaded (for verification)
            if (window.parent && window.parent !== window) {
              window.parent.postMessage('ga-loaded', '*');
            }
          `,
        }}
      />
    </>
  )
}

export default GoogleAnalytics
