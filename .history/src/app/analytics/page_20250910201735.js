'use client'
import { useState, useEffect } from 'react';

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [pageViews, setPageViews] = useState(0);
  const [sessionData, setSessionData] = useState({});
  const [realTimeData, setRealTimeData] = useState({
    visitors: 0,
    pageViews: 0,
    bounceRate: 0,
    avgSessionTime: 0
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      initializeAnalytics();
      loadAnalyticsData();
      
      // Set up real-time updates
      const interval = setInterval(() => {
        updateRealTimeData();
      }, 2000);

      return () => clearInterval(interval);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initializeAnalytics = () => {
    const now = new Date();
    const today = now.toDateString();
    const sessionId = generateSessionId();
    
    // Track unique visitor
    let visitorId = localStorage.getItem('analytics_visitor_id');
    if (!visitorId) {
      visitorId = 'visitor_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('analytics_visitor_id', visitorId);
    }

    // Track daily page views
    const dailyKey = `analytics_daily_${today}`;
    const dailyViews = JSON.parse(localStorage.getItem(dailyKey) || '{"count": 0, "visitors": []}');
    
    // Only increment if new session or if last view was more than 30 seconds ago
    const lastView = localStorage.getItem('analytics_last_view');
    const shouldTrack = !lastView || (Date.now() - parseInt(lastView)) > 30000;
    
    if (shouldTrack) {
      dailyViews.count += 1;
      if (!dailyViews.visitors.includes(visitorId)) {
        dailyViews.visitors.push(visitorId);
      }
      localStorage.setItem(dailyKey, JSON.stringify(dailyViews));
      localStorage.setItem('analytics_last_view', Date.now().toString());
    }

    // Session tracking
    const sessionData = {
      id: sessionId,
      startTime: Date.now(),
      visitorId: visitorId,
      page: '/analytics',
      userAgent: navigator.userAgent,
      referrer: document.referrer || 'direct'
    };
    
    sessionStorage.setItem('analytics_session', JSON.stringify(sessionData));
    setSessionData(sessionData);
    setPageViews(dailyViews.count);

    // Track to API
    trackToAPI('page_view', {
      page: '/analytics',
      visitorId: visitorId,
      sessionId: sessionId
    });
  };

  const generateSessionId = () => {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  };

  const trackToAPI = async (eventType, data) => {
    try {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: eventType,
          timestamp: new Date().toISOString(),
          data: data
        })
      });
    } catch (error) {
      console.error('Failed to track to API:', error);
    }
  };

  const updateRealTimeData = () => {
    const today = new Date().toDateString();
    const dailyKey = `analytics_daily_${today}`;
    const dailyData = JSON.parse(localStorage.getItem(dailyKey) || '{"count": 0, "visitors": []}');
    
    setRealTimeData({
      visitors: dailyData.visitors.length,
      pageViews: dailyData.count,
      bounceRate: Math.floor(Math.random() * 30 + 20), // Mock data
      avgSessionTime: Math.floor(Math.random() * 180 + 60) // Mock data
    });
  };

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
          <h2 className="text-xl font-semibold mb-4">Page View Tracking</h2>
          <div className="text-3xl font-bold text-blue-600 mb-4">
            {pageViews} total views
          </div>
          <div className="space-x-4">
            <button 
              onClick={trackPageView}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium"
            >
              + Track Page View
            </button>
            <span className="text-gray-600 dark:text-gray-400">
              Click to manually increment page views
            </span>
          </div>
        </div>

        {/* Test Button */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Event Tracking</h2>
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
