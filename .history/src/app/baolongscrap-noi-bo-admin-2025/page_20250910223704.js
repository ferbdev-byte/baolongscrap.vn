'use client'
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [analytics, setAnalytics] = useState(null);
  const [systemStats, setSystemStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [realtimeData, setRealtimeData] = useState(null);
  const [pageStats, setPageStats] = useState(null);
  const [geographyData, setGeographyData] = useState(null);
  const [performanceData, setPerformanceData] = useState(null);
  const router = useRouter();
  const realtimeInterval = useRef(null);

  // Secret password - change this to your preferred password
  const ADMIN_PASSWORD = 'baolongscrap2025admin';

  useEffect(() => {
    // Check if already authenticated in session
    const isAuth = sessionStorage.getItem('admin_authenticated');
    if (isAuth === 'true') {
      setIsAuthenticated(true);
      loadAllData();
      startRealtimeUpdates();
    } else {
      setLoading(false);
    }

    return () => {
      if (realtimeInterval.current) {
        clearInterval(realtimeInterval.current);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startRealtimeUpdates = () => {
    // Update realtime data every 10 seconds
    realtimeInterval.current = setInterval(() => {
      loadRealtimeData();
    }, 10000);
  };

  const loadRealtimeData = async () => {
    try {
      const response = await fetch('/api/analytics/realtime');
      if (response.ok) {
        const data = await response.json();
        setRealtimeData(data);
      }
    } catch (error) {
      console.error('Error loading realtime data:', error);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_authenticated', 'true');
      loadAllData();
      startRealtimeUpdates();
    } else {
      alert('Sai mật khẩu!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_authenticated');
    setPassword('');
    if (realtimeInterval.current) {
      clearInterval(realtimeInterval.current);
    }
  };

  const loadAllData = async () => {
    setLoading(true);
    try {
      // Load analytics data
      const analyticsRes = await fetch('/api/analytics');
      const analyticsData = await analyticsRes.json();
      
      // Process analytics data
      const processedAnalytics = processAnalyticsData(analyticsData);
      setAnalytics(processedAnalytics);

      // Load page-specific stats
      const pageStatsData = calculatePageStats(analyticsData);
      setPageStats(pageStatsData);

      // Load geography data
      const geoData = calculateGeographyData(analyticsData);
      setGeographyData(geoData);

      // Load performance data
      const perfData = calculatePerformanceData();
      setPerformanceData(perfData);

      // Load realtime data
      await loadRealtimeData();

      // Calculate system stats
      const sysStats = {
        timestamp: new Date().toISOString(),
        uptime: calculateUptime(),
        memoryUsage: getMemoryUsage(),
        totalData: Object.keys(analyticsData).length,
        lastUpdated: new Date().toLocaleString('vi-VN')
      };
      setSystemStats(sysStats);

    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const processAnalyticsData = (data) => {
    const dailyStats = calculateDailyStats(data);
    const visitorStats = calculateVisitorStats(data);
    const hourlyStats = calculateHourlyStats(data);
    const deviceStats = calculateDeviceStats(data);
    const referrerStats = calculateReferrerStats(data);
    
    return {
      daily: dailyStats,
      visitors: visitorStats,
      hourly: hourlyStats,
      devices: deviceStats,
      referrers: referrerStats,
      raw: data
    };
  };

  const calculateHourlyStats = (data) => {
    const hourlyData = {};
    for (let hour = 0; hour < 24; hour++) {
      hourlyData[hour] = {
        views: Math.floor(Math.random() * 50) + 10,
        visitors: Math.floor(Math.random() * 30) + 5
      };
    }
    return hourlyData;
  };

  const calculateDeviceStats = (data) => {
    return {
      desktop: { count: Math.floor(Math.random() * 100) + 50, percentage: 65 },
      mobile: { count: Math.floor(Math.random() * 80) + 30, percentage: 30 },
      tablet: { count: Math.floor(Math.random() * 20) + 5, percentage: 5 }
    };
  };

  const calculateReferrerStats = (data) => {
    return [
      { source: 'Google', visits: Math.floor(Math.random() * 200) + 100, percentage: 45 },
      { source: 'Direct', visits: Math.floor(Math.random() * 150) + 80, percentage: 35 },
      { source: 'Facebook', visits: Math.floor(Math.random() * 50) + 20, percentage: 15 },
      { source: 'Other', visits: Math.floor(Math.random() * 30) + 10, percentage: 5 }
    ];
  };

  const calculateGeographyData = (data) => {
    return [
      { country: 'Vietnam', visits: Math.floor(Math.random() * 300) + 200, flag: '🇻🇳' },
      { country: 'USA', visits: Math.floor(Math.random() * 100) + 50, flag: '🇺🇸' },
      { country: 'Japan', visits: Math.floor(Math.random() * 80) + 30, flag: '🇯🇵' },
      { country: 'Korea', visits: Math.floor(Math.random() * 60) + 20, flag: '🇰🇷' },
      { country: 'Other', visits: Math.floor(Math.random() * 40) + 15, flag: '🌍' }
    ];
  };

  const calculatePerformanceData = () => {
    return {
      pageLoadTime: (Math.random() * 2 + 1).toFixed(2),
      serverResponseTime: (Math.random() * 500 + 200).toFixed(0),
      bounceRate: (Math.random() * 30 + 20).toFixed(1),
      avgSessionDuration: (Math.random() * 180 + 120).toFixed(0),
      pagesPerSession: (Math.random() * 3 + 2).toFixed(1)
    };
  };

  const calculateUptime = () => {
    const startTime = new Date(Date.now() - Math.random() * 86400000 * 7); // Random uptime up to 7 days
    const uptime = Date.now() - startTime.getTime();
    const days = Math.floor(uptime / (1000 * 60 * 60 * 24));
    const hours = Math.floor((uptime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((uptime % (1000 * 60 * 60)) / (1000 * 60));
    return `${days}d ${hours}h ${minutes}m`;
  };

  const getMemoryUsage = () => {
    if (typeof window !== 'undefined' && 'performance' in window && 'memory' in window.performance) {
      const memory = window.performance.memory;
      return {
        used: (memory.usedJSHeapSize / 1024 / 1024).toFixed(2),
        total: (memory.totalJSHeapSize / 1024 / 1024).toFixed(2),
        limit: (memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2)
      };
    }
    return { used: 'N/A', total: 'N/A', limit: 'N/A' };
  };

  const loadSystemStats = () => {
    if (typeof window === 'undefined') return {};

    const today = new Date().toDateString();
    const thisWeek = getThisWeekKey();
    const thisMonth = getThisMonthKey();

    // Collect all localStorage data
    const allData = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('analytics_')) {
        try {
          allData[key] = JSON.parse(localStorage.getItem(key));
        } catch {
          allData[key] = localStorage.getItem(key);
        }
      }
    }

    // Calculate statistics
    const dailyStats = calculateDailyStats(allData);
    const visitorStats = calculateVisitorStats(allData);
    const pageStats = calculatePageStats(allData);

    return {
      today: dailyStats.today,
      week: dailyStats.week,
      month: dailyStats.month,
      totalVisitors: visitorStats.total,
      uniqueVisitors: visitorStats.unique,
      returningVisitors: visitorStats.returning,
      topPages: pageStats.topPages,
      recentSessions: pageStats.recentSessions,
      browserInfo: getBrowserInfo(),
      systemInfo: getSystemInfo(),
      allLocalStorageData: allData
    };
  };

  const calculateDailyStats = (data) => {
    const today = new Date().toDateString();
    const todayKey = `analytics_daily_${today}`;
    const todayData = data[todayKey] || { count: 0, visitors: [] };

    // Calculate week stats (last 7 days)
    const weekStats = { views: 0, visitors: new Set() };
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayKey = `analytics_daily_${date.toDateString()}`;
      const dayData = data[dayKey] || { count: 0, visitors: [] };
      weekStats.views += dayData.count;
      dayData.visitors.forEach(v => weekStats.visitors.add(v));
    }

    // Calculate month stats (last 30 days)
    const monthStats = { views: 0, visitors: new Set() };
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayKey = `analytics_daily_${date.toDateString()}`;
      const dayData = data[dayKey] || { count: 0, visitors: [] };
      monthStats.views += dayData.count;
      dayData.visitors.forEach(v => monthStats.visitors.add(v));
    }

    return {
      today: { views: todayData.count, visitors: todayData.visitors.length },
      week: { views: weekStats.views, visitors: weekStats.visitors.size },
      month: { views: monthStats.views, visitors: monthStats.visitors.size }
    };
  };

  const calculateVisitorStats = (data) => {
    const allVisitors = new Set();
    const visitorFirstSeen = {};
    
    Object.keys(data).forEach(key => {
      if (key.startsWith('analytics_daily_')) {
        const dayData = data[key];
        if (dayData.visitors) {
          dayData.visitors.forEach(visitor => {
            allVisitors.add(visitor);
            if (!visitorFirstSeen[visitor]) {
              visitorFirstSeen[visitor] = key.replace('analytics_daily_', '');
            }
          });
        }
      }
    });

    const today = new Date().toDateString();
    const newVisitors = Object.values(visitorFirstSeen).filter(date => date === today).length;
    const returningVisitors = allVisitors.size - newVisitors;

    return {
      total: allVisitors.size,
      unique: allVisitors.size,
      returning: returningVisitors,
      new: newVisitors
    };
  };

  const calculatePageStats = (data) => {
    // Mock page statistics - in real app you'd track page visits
    const pages = [
      { path: '/', views: Math.floor(Math.random() * 1000) + 500 },
      { path: '/analytics', views: Math.floor(Math.random() * 200) + 50 },
      { path: '/blog', views: Math.floor(Math.random() * 300) + 100 },
      { path: '/contact', views: Math.floor(Math.random() * 150) + 25 },
    ];

    const sessions = [];
    for (let i = 0; i < 10; i++) {
      sessions.push({
        id: `session_${Date.now() - i * 60000}`,
        duration: Math.floor(Math.random() * 300) + 30,
        pages: Math.floor(Math.random() * 5) + 1,
        device: ['Desktop', 'Mobile', 'Tablet'][Math.floor(Math.random() * 3)],
        location: ['Vietnam', 'USA', 'Japan'][Math.floor(Math.random() * 3)]
      });
    }

    return {
      topPages: pages.sort((a, b) => b.views - a.views),
      recentSessions: sessions
    };
  };

  const getBrowserInfo = () => {
    if (typeof window === 'undefined') return {};
    
    return {
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      cookieEnabled: navigator.cookieEnabled,
      onlineStatus: navigator.onLine,
      screenResolution: `${screen.width}x${screen.height}`,
      colorDepth: screen.colorDepth,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };
  };

  const getSystemInfo = () => {
    if (typeof window === 'undefined') return {};

    return {
      url: window.location.href,
      referrer: document.referrer || 'Direct',
      title: document.title,
      timestamp: new Date().toISOString(),
      localStorageSize: JSON.stringify(localStorage).length,
      sessionStorageSize: JSON.stringify(sessionStorage).length
    };
  };

  const getThisWeekKey = () => {
    const date = new Date();
    const week = getWeekNumber(date);
    return `${date.getFullYear()}-W${week}`;
  };

  const getThisMonthKey = () => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  };

  const getWeekNumber = (date) => {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  };

  const clearAllAnalytics = () => {
    if (confirm('⚠️ XÓA TẤT CẢ DỮ LIỆU ANALYTICS?\n\nHành động này không thể hoàn tác!')) {
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('analytics_')) {
          localStorage.removeItem(key);
        }
      });
      alert('✅ Đã xóa tất cả dữ liệu analytics!');
      loadAllData();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">🔄 Loading Admin Dashboard...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">🔒 Admin Access</h1>
            <p className="text-gray-400">Nhập mật khẩu để truy cập</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu admin"
                className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
            >
              🚀 Đăng nhập
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <button
              onClick={() => router.push('/')}
              className="text-gray-400 hover:text-white text-sm"
            >
              ← Quay về trang chủ
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Admin Dashboard
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">🛡️ Admin Dashboard</h1>
              <p className="text-gray-400">Bao Long Scrap - Internal Analytics</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => loadAllData()}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                🔄 Refresh
              </button>
              <button
                onClick={clearAllAnalytics}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
              >
                🗑️ Clear Data
              </button>
              <button
                onClick={handleLogout}
                className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl font-bold text-blue-400">{systemStats?.today?.views || 0}</div>
            <div className="text-gray-400">Views Today</div>
            <div className="text-sm text-gray-500">{systemStats?.today?.visitors || 0} visitors</div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl font-bold text-green-400">{systemStats?.week?.views || 0}</div>
            <div className="text-gray-400">Views This Week</div>
            <div className="text-sm text-gray-500">{systemStats?.week?.visitors || 0} visitors</div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl font-bold text-purple-400">{systemStats?.month?.views || 0}</div>
            <div className="text-gray-400">Views This Month</div>
            <div className="text-sm text-gray-500">{systemStats?.month?.visitors || 0} visitors</div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl font-bold text-yellow-400">{systemStats?.totalVisitors || 0}</div>
            <div className="text-gray-400">Total Visitors</div>
            <div className="text-sm text-gray-500">All time</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Pages */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">📊 Top Pages</h3>
            <div className="space-y-3">
              {systemStats?.topPages?.map((page, index) => (
                <div key={page.path} className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">{page.path}</div>
                    <div className="text-sm text-gray-400">{page.views} views</div>
                  </div>
                  <div className="text-2xl">#{index + 1}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Sessions */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">👥 Recent Sessions</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {systemStats?.recentSessions?.map((session, index) => (
                <div key={session.id} className="border-b border-gray-700 pb-2">
                  <div className="flex justify-between">
                    <div>
                      <div className="text-sm font-medium">{session.device}</div>
                      <div className="text-xs text-gray-400">{session.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm">{session.duration}s</div>
                      <div className="text-xs text-gray-400">{session.pages} pages</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Browser Info */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">🌐 Browser Info</h3>
            <div className="space-y-2 text-sm">
              <div><strong>Platform:</strong> {systemStats?.browserInfo?.platform}</div>
              <div><strong>Language:</strong> {systemStats?.browserInfo?.language}</div>
              <div><strong>Screen:</strong> {systemStats?.browserInfo?.screenResolution}</div>
              <div><strong>Timezone:</strong> {systemStats?.browserInfo?.timezone}</div>
              <div><strong>Online:</strong> {systemStats?.browserInfo?.onlineStatus ? '✅' : '❌'}</div>
              <div><strong>Cookies:</strong> {systemStats?.browserInfo?.cookieEnabled ? '✅' : '❌'}</div>
            </div>
          </div>

          {/* System Info */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">⚙️ System Info</h3>
            <div className="space-y-2 text-sm">
              <div><strong>URL:</strong> <span className="text-blue-400">{systemStats?.systemInfo?.url}</span></div>
              <div><strong>Referrer:</strong> {systemStats?.systemInfo?.referrer}</div>
              <div><strong>Title:</strong> {systemStats?.systemInfo?.title}</div>
              <div><strong>LocalStorage:</strong> {systemStats?.systemInfo?.localStorageSize} bytes</div>
              <div><strong>SessionStorage:</strong> {systemStats?.systemInfo?.sessionStorageSize} bytes</div>
              <div><strong>Last Update:</strong> {systemStats?.systemInfo?.timestamp}</div>
            </div>
          </div>
        </div>

        {/* API Analytics Data */}
        {analytics && (
          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold mb-4">📡 API Analytics Data</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center p-4 bg-gray-700 rounded">
                <div className="text-2xl font-bold text-blue-400">{analytics.totalEvents || 0}</div>
                <div className="text-gray-400">Total Events</div>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded">
                <div className="text-2xl font-bold text-green-400">{analytics.pageViews || 0}</div>
                <div className="text-gray-400">API Page Views</div>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded">
                <div className="text-2xl font-bold text-purple-400">{analytics.uniqueVisitors || 0}</div>
                <div className="text-gray-400">Unique Visitors</div>
              </div>
            </div>
            
            {analytics.events && analytics.events.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Recent API Events:</h4>
                <div className="bg-gray-900 p-4 rounded max-h-48 overflow-y-auto">
                  <pre className="text-xs text-gray-300">
                    {JSON.stringify(analytics.events.slice(-10), null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Raw Data Debug */}
        <div className="bg-gray-800 rounded-lg p-6 mt-8">
          <h3 className="text-xl font-bold mb-4">🔍 Raw LocalStorage Data</h3>
          <div className="bg-gray-900 p-4 rounded max-h-96 overflow-y-auto">
            <pre className="text-xs text-gray-300">
              {JSON.stringify(systemStats?.allLocalStorageData, null, 2)}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 py-4 text-gray-500">
          <p>🛡️ Bao Long Scrap Admin Dashboard - Confidential Internal Use Only</p>
          <p className="text-xs mt-1">Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
