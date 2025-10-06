'use client';

import { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';

/**
 * CookieConsent Component
 *
 * GDPR/CCPA compliant cookie consent banner
 * Allows users to accept/reject analytics cookies
 * Stores preference in localStorage
 */
export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent');

    if (!consent) {
      // Show banner after 1 second delay for better UX
      setTimeout(() => setShowBanner(true), 1000);
    } else if (consent === 'accepted') {
      // User already accepted, enable analytics
      enableAnalytics();
    }
  }, []);

  const enableAnalytics = () => {
    // Grant consent to Google Analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied', // We don't use ads
      });
    }
  };

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    enableAnalytics();
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300); // Wait for fade out
  };

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected');

    // Deny consent to Google Analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
      });
    }

    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300);
  };

  if (!showBanner) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
    >
      <div className="max-w-6xl mx-auto bg-white dark:bg-dark shadow-2xl rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="p-4 md:p-6">
          <div className="flex items-start gap-4">
            {/* Cookie Icon */}
            <div className="flex-shrink-0">
              <Cookie className="w-6 h-6 text-accent" />
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-dark dark:text-light mb-2">
                🍪 Chúng tôi sử dụng cookies
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Chúng tôi sử dụng cookies để phân tích lưu lượng truy cập và cải thiện trải nghiệm
                của bạn. Dữ liệu được xử lý theo{' '}
                <a
                  href="/privacy-policy"
                  className="text-accent hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  chính sách bảo mật
                </a>{' '}
                của chúng tôi. Bạn có thể chấp nhận hoặc từ chối việc sử dụng cookies phân tích.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAccept}
                  className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accentDark transition-colors font-medium"
                >
                  Chấp nhận
                </button>
                <button
                  onClick={handleReject}
                  className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-dark dark:text-light rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  Từ chối
                </button>
                <a
                  href="/privacy-policy"
                  className="px-6 py-2 text-gray-600 dark:text-gray-400 hover:text-dark dark:hover:text-light transition-colors font-medium flex items-center justify-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tìm hiểu thêm
                </a>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={handleReject}
              className="flex-shrink-0 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Đóng"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
