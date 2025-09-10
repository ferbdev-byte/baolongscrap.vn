'use client'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [analytics, setAnalytics] = useState(null);
  const [systemStats, setSystemStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Secret password - change this to your preferred password
  const ADMIN_PASSWORD = 'baolongscrap2025admin';

  useEffect(() => {
    // Check if already authenticated in session
    const isAuth = sessionStorage.getItem('admin_authenticated');
    if (isAuth === 'true') {
      setIsAuthenticated(true);
      loadAllData();
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_authenticated', 'true');
      loadAllData();
    } else {
      alert('Sai mật khẩu!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_authenticated');
    setPassword('');
  };

  const loadAllData = async () => {
    setLoading(true);
    try {
      // Load analytics data
      const analyticsRes = await fetch('/api/analytics');
      const analyticsData = await analyticsRes.json();
      setAnalytics(analyticsData);

      // Load system stats
      const systemData = await loadSystemStats();
      setSystemStats(systemData);
    } catch (error) {
      console.error('Error loading admin data:', error);
    }
    setLoading(false);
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
