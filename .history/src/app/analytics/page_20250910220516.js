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

  const clearAnalytics = () => {
    if (confirm('Xóa tất cả dữ liệu analytics?')) {
      // Clear localStorage
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('analytics_')) {
          localStorage.removeItem(key);
        }
      });
      
      // Reset state
      setPageViews(0);
      setRealTimeData({
        visitors: 0,
        pageViews: 0,
        bounceRate: 0,
        avgSessionTime: 0
      });
      
      alert('Đã xóa dữ liệu analytics!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            📊 Analytics Dashboard
          </h1>
          <button 
            onClick={clearAnalytics}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
          >
            Clear Data
          </button>
        </div>

        {/* Real-time Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Visitors Today</p>
                <p className="text-2xl font-bold text-blue-600">{realTimeData.visitors}</p>
              </div>
              <div className="text-blue-500">👥</div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Page Views</p>
                <p className="text-2xl font-bold text-green-600">{realTimeData.pageViews}</p>
              </div>
              <div className="text-green-500">📈</div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Bounce Rate</p>
                <p className="text-2xl font-bold text-yellow-600">{realTimeData.bounceRate}%</p>
              </div>
              <div className="text-yellow-500">⚡</div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Session</p>
                <p className="text-2xl font-bold text-purple-600">{realTimeData.avgSessionTime}s</p>
              </div>
              <div className="text-purple-500">⏱️</div>
            </div>
          </div>
        </div>

        {/* Session Info */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Current Session</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Visitor ID:</span> 
              <span className="ml-2 text-gray-600 dark:text-gray-400 font-mono text-xs">
                {sessionData.visitorId?.slice(-12) || 'Loading...'}
              </span>
            </div>
            <div>
              <span className="font-medium">Session ID:</span> 
              <span className="ml-2 text-gray-600 dark:text-gray-400 font-mono text-xs">
                {sessionData.id?.slice(-12) || 'Loading...'}
              </span>
            </div>
            <div>
              <span className="font-medium">Start Time:</span> 
              <span className="ml-2 text-gray-600 dark:text-gray-400">
                {sessionData.startTime ? new Date(sessionData.startTime).toLocaleTimeString() : 'Loading...'}
              </span>
            </div>
            <div>
              <span className="font-medium">Referrer:</span> 
              <span className="ml-2 text-gray-600 dark:text-gray-400">
                {sessionData.referrer || 'Direct'}
              </span>
            </div>
          </div>
        </div>

        {/* Analytics Data from API */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">API Analytics Data</h2>
          {analyticsData ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded">
                  <div className="text-2xl font-bold text-blue-600">{analyticsData.totalEvents || 0}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Events</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded">
                  <div className="text-2xl font-bold text-green-600">{analyticsData.pageViews || 0}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">API Page Views</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded">
                  <div className="text-2xl font-bold text-purple-600">{analyticsData.uniqueVisitors || 0}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Unique Visitors</div>
                </div>
              </div>
              
              {analyticsData.events && analyticsData.events.length > 0 && (
                <div>
                  <h3 className="font-medium mb-2">Recent Events (Last 5):</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {analyticsData.events.slice(-5).reverse().map((event, index) => (
                      <div key={index} className="bg-gray-50 dark:bg-gray-700 p-3 rounded text-sm">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-medium text-blue-600">{event.type}</span>
                            {event.data && (
                              <div className="text-gray-600 dark:text-gray-400 mt-1">
                                {JSON.stringify(event.data, null, 2)}
                              </div>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(event.timestamp).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">Loading analytics data...</p>
            </div>
          )}
        </div>

        {/* Google Analytics Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Integration Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-medium">Google Analytics:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  typeof window !== 'undefined' && window.gtag && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID 
                    ? 'bg-green-100 text-green-800' 
                    : process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID 
                    ? 'bg-yellow-100 text-yellow-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {typeof window !== 'undefined' && window.gtag && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID 
                    ? '✅ Active & Working' 
                    : process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID 
                    ? '⚠️ Configured' 
                    : '❌ Not configured'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Google Tag Manager:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  process.env.NEXT_PUBLIC_GTM_ID ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {process.env.NEXT_PUBLIC_GTM_ID ? '✅ Active' : '❌ Not configured'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Local Analytics:</span>
                <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                  ✅ Active
                </span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-medium">GA ID:</span> 
                <span className="ml-2 text-gray-600 dark:text-gray-400 font-mono">
                  {typeof window !== 'undefined' 
                    ? (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'Not set')
                    : 'Loading...'}
                </span>
              </div>
              <div>
                <span className="font-medium">GTM ID:</span> 
                <span className="ml-2 text-gray-600 dark:text-gray-400 font-mono">
                  {typeof window !== 'undefined' 
                    ? (process.env.NEXT_PUBLIC_GTM_ID || 'Not set')
                    : 'Loading...'}
                </span>
              </div>
              <div>
                <span className="font-medium">gtag available:</span> 
                <span className="ml-2 text-gray-600 dark:text-gray-400">
                  {typeof window !== 'undefined' 
                    ? (window.gtag ? '✅ Yes' : '❌ No')
                    : 'Loading...'}
                </span>
              </div>
              <div>
                <span className="font-medium">Environment:</span> 
                <span className="ml-2 text-gray-600 dark:text-gray-400">
                  {typeof window !== 'undefined' 
                    ? (window.location.hostname === 'localhost' ? 'Development' : 'Production')
                    : 'Loading...'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center space-x-4">
          <a 
            href="/debug-env"
            className="inline-flex items-center text-red-500 hover:text-red-600 font-medium"
          >
            🔧 Debug Environment Variables
          </a>
          <a 
            href="/"
            className="inline-flex items-center text-blue-500 hover:text-blue-600 font-medium"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
