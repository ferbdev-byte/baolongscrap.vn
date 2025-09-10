'use client'
import { useEffect, useState } from 'react';

const GoogleAnalyticsStatus = () => {
  const [gaStatus, setGaStatus] = useState('⏳ Đang load...');
  const [gtmStatus, setGtmStatus] = useState('⏳ Đang load...');

  useEffect(() => {
    // Check Google Analytics
    const checkGA = () => {
      if (typeof window !== 'undefined') {
        if (window.gtag && window.dataLayer) {
          setGaStatus('✅ Google Analytics hoạt động');
        } else {
          setGaStatus('❌ Google Analytics lỗi');
        }
        
        if (window.dataLayer && window.google_tag_manager) {
          setGtmStatus('✅ Google Tag Manager hoạt động');
        } else {
          setGtmStatus('❌ Google Tag Manager lỗi');
        }
      }
    };

    // Check after a delay to ensure scripts are loaded
    const timer = setTimeout(checkGA, 3000);
    
    // Also check immediately
    checkGA();

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-20 right-4 z-50 bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg border text-sm max-w-xs">
      <h4 className="font-bold mb-2 text-slate-800 dark:text-white">📊 Analytics Status</h4>
      <div className="space-y-1 text-xs">
        <div>{gaStatus}</div>
        <div>{gtmStatus}</div>
        <div className="text-slate-500 dark:text-slate-400 mt-2">
          GA ID: G-369M1Q01X2<br/>
          GTM ID: GTM-T32WXF8L
        </div>
      </div>
    </div>
  );
};

export default GoogleAnalyticsStatus;
