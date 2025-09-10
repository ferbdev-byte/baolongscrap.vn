'use client'
import { trackEvent } from '@/src/utils/analytics';

const AnalyticsTest = () => {
  const testAnalytics = () => {
    // Test GA event
    trackEvent('test_analytics', {
      category: 'test',
      label: 'manual_test',
      value: 1
    });
    
    // Test GTM dataLayer push
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({
        event: 'test_gtm',
        test_category: 'manual_test',
        test_action: 'button_click'
      });
    }
    
    alert('Test events đã được gửi! Kiểm tra Google Analytics Real-time và GTM Debug Console.');
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={testAnalytics}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-lg transition-colors text-sm font-medium"
      >
        🧪 Test Analytics
      </button>
    </div>
  );
};

export default AnalyticsTest;
