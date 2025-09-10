'use client'
import { useState, useEffect, useRef } from 'react';

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [pageViews, setPageViews] = useState(0);
  const hasTrackedView = useRef(false);

  useEffect(() => {
    // Track page view cho trang analytics - chỉ 1 lần per session
    if (typeof window !== 'undefined' && !hasTrackedView.current) {
      // Check if already tracked in current session
      const sessionKey = 'analytics_page_tracked_' + Date.now().toString().slice(0, -3); // per minute
      const alreadyTracked = sessionStorage.getItem(sessionKey);
      
      if (!alreadyTracked) {
        hasTrackedView.current = true;
        sessionStorage.setItem(sessionKey, 'true');
        
        // Increment page views
        const currentViews = parseInt(localStorage.getItem('analytics_page_views') || '0');
        const newViews = currentViews + 1;
        localStorage.setItem('analytics_page_views', newViews.toString());
        setPageViews(newViews);
        
        console.log('📊 Page view tracked:', newViews);
      } else {
        // Just load current count without incrementing
        const currentViews = parseInt(localStorage.getItem('analytics_page_views') || '0');
        setPageViews(currentViews);
        console.log('📊 Page view already tracked, showing current:', currentViews);
      }

      // Load analytics data từ API
      loadAnalyticsData();
    }
  }, []);

  const loadAnalyticsData = async () => {
    try {
      const response = await fetch('/api/analytics');
      if (response.ok) {
        const data = await response.json();
        setAnalyticsData(data);
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };

  const testLocalAnalytics = () => {
    if (typeof window !== 'undefined') {
      // Test event tracking
      const events = JSON.parse(localStorage.getItem('analytics_events') || '[]');
      const newEvent = {
        id: Date.now(),
        type: 'test_click',
        timestamp: new Date().toISOString(),
        data: { button: 'Test Analytics' }
      };
      events.push(newEvent);
      localStorage.setItem('analytics_events', JSON.stringify(events));
      
      // Reload data
      loadAnalyticsData();
      alert('Test event tracked! Check localStorage.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          📊 Analytics Dashboard
        </h1>

        {/* Page Views Counter */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Current Session Stats</h2>
          <div className="text-3xl font-bold text-blue-600">
            {pageViews} page views
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            This analytics page has been viewed {pageViews} times
          </p>
        </div>

        {/* Test Button */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Local Analytics</h2>
          <button 
            onClick={testLocalAnalytics}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium"
          >
            Track Test Event
          </button>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Click to test event tracking in localStorage
          </p>
        </div>

        {/* Analytics Data */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Analytics Data</h2>
          {analyticsData ? (
            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Total Events: {analyticsData.totalEvents || 0}</h3>
              </div>
              <div>
                <h3 className="font-medium">Recent Events:</h3>
                <pre className="bg-gray-100 dark:bg-gray-700 p-4 rounded mt-2 text-sm overflow-auto">
                  {JSON.stringify(analyticsData.events?.slice(-5) || [], null, 2)}
                </pre>
              </div>
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">Loading analytics data...</p>
          )}
        </div>

        {/* Google Analytics Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">Google Analytics Status</h2>
          <div className="space-y-2">
            <div>
              <span className="font-medium">GA ID:</span> {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'Not configured'}
            </div>
            <div>
              <span className="font-medium">GTM ID:</span> {process.env.NEXT_PUBLIC_GTM_ID || 'Not configured'}
            </div>
            <div>
              <span className="font-medium">gtag available:</span> {typeof window !== 'undefined' && window.gtag ? '✅ Yes' : '❌ No'}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 text-center">
          <a 
            href="/"
            className="text-blue-500 hover:text-blue-600 font-medium"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
