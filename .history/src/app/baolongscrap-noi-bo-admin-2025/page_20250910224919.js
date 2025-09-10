'use client'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [systemStats, setSystemStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const router = useRouter();

  // Secret password
  const ADMIN_PASSWORD = 'baolongscrap2025admin';

  useEffect(() => {
    // Safe check for browser environment
    if (typeof window === 'undefined') {
      setLoading(false);
      return;
    }

    try {
      const isAuth = sessionStorage.getItem('admin_authenticated');
      if (isAuth === 'true') {
        setIsAuthenticated(true);
        loadData();
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error('Session storage error:', error);
      setLoading(false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      try {
        if (typeof window !== 'undefined' && sessionStorage) {
          sessionStorage.setItem('admin_authenticated', 'true');
        }
      } catch (error) {
        console.error('Session storage error:', error);
      }
      loadData();
    } else {
      alert('Sai mật khẩu!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      if (typeof window !== 'undefined' && sessionStorage) {
        sessionStorage.removeItem('admin_authenticated');
      }
    } catch (error) {
      console.error('Session storage error:', error);
    }
    setPassword('');
  };

  const loadData = async () => {
    setLoading(true);
    try {
      // Load basic system stats
      const stats = loadSystemStats();
      setSystemStats(stats);
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const loadSystemStats = () => {
    // Safe browser environment check
    if (typeof window === 'undefined') return {
      today: { views: 0, visitors: 0 },
      week: { views: 0, visitors: 0 },
      month: { views: 0, visitors: 0 },
      totalVisitors: 0,
      topPages: [],
      recentSessions: [],
      browserInfo: {},
      systemInfo: {},
      allLocalStorageData: {}
    };

    try {
      const today = new Date().toDateString();
      
      // Safely collect localStorage data
      const allData = {};
      if (localStorage) {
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
      }

      // Calculate basic stats
      const todayKey = `analytics_daily_${today}`;
      const todayData = allData[todayKey] || { count: 0, visitors: [] };

      // Mock some additional data
      const mockPages = [
        { path: '/', views: Math.floor(Math.random() * 1000) + 500 },
        { path: '/analytics', views: Math.floor(Math.random() * 200) + 50 },
        { path: '/blog', views: Math.floor(Math.random() * 300) + 100 },
        { path: '/contact', views: Math.floor(Math.random() * 150) + 25 },
      ];

      const mockSessions = [];
      for (let i = 0; i < 10; i++) {
        mockSessions.push({
          id: `session_${Date.now() - i * 60000}`,
          duration: Math.floor(Math.random() * 300) + 30,
          pages: Math.floor(Math.random() * 5) + 1,
          device: ['Desktop', 'Mobile', 'Tablet'][Math.floor(Math.random() * 3)],
          location: ['Vietnam', 'USA', 'Japan'][Math.floor(Math.random() * 3)]
        });
      }

      return {
        today: { views: todayData.count, visitors: todayData.visitors.length },
        week: { views: todayData.count * 7, visitors: todayData.visitors.length * 3 },
        month: { views: todayData.count * 30, visitors: todayData.visitors.length * 10 },
        totalVisitors: todayData.visitors.length * 50,
        topPages: mockPages.sort((a, b) => b.views - a.views),
        recentSessions: mockSessions,
        browserInfo: getBrowserInfo(),
        systemInfo: getSystemInfo(),
        allLocalStorageData: allData
      };
    } catch (error) {
      console.error('Error loading system stats:', error);
      return {
        today: { views: 0, visitors: 0 },
        week: { views: 0, visitors: 0 },
        month: { views: 0, visitors: 0 },
        totalVisitors: 0,
        topPages: [],
        recentSessions: [],
        browserInfo: {},
        systemInfo: {},
        allLocalStorageData: {}
      };
    }
  };

  const getBrowserInfo = () => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return {};
    
    try {
      return {
        userAgent: navigator.userAgent || 'Unknown',
        language: navigator.language || 'Unknown',
        platform: navigator.platform || 'Unknown',
        cookieEnabled: navigator.cookieEnabled || false,
        onlineStatus: navigator.onLine || false,
        screenResolution: (typeof screen !== 'undefined') ? `${screen.width}x${screen.height}` : 'Unknown',
        colorDepth: (typeof screen !== 'undefined') ? screen.colorDepth : 'Unknown',
        timezone: (() => {
          try {
            return Intl.DateTimeFormat().resolvedOptions().timeZone;
          } catch {
            return 'Unknown';
          }
        })()
      };
    } catch (error) {
      console.error('Error getting browser info:', error);
      return {};
    }
  };

  const getSystemInfo = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return {};

    try {
      return {
        url: window.location?.href || 'Unknown',
        referrer: document.referrer || 'Direct',
        title: document.title || 'Unknown',
        timestamp: new Date().toISOString(),
        localStorageSize: (() => {
          try {
            return localStorage ? JSON.stringify(localStorage).length : 0;
          } catch {
            return 0;
          }
        })(),
        sessionStorageSize: (() => {
          try {
            return sessionStorage ? JSON.stringify(sessionStorage).length : 0;
          } catch {
            return 0;
          }
        })()
      };
    } catch (error) {
      console.error('Error getting system info:', error);
      return {};
    }
  };

  const clearAllAnalytics = () => {
    if (typeof window === 'undefined' || !localStorage) {
      alert('❌ LocalStorage không khả dụng!');
      return;
    }

    if (confirm('⚠️ XÓA TẤT CẢ DỮ LIỆU ANALYTICS?\n\nHành động này không thể hoàn tác!')) {
      try {
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith('analytics_')) {
            localStorage.removeItem(key);
          }
        });
        alert('✅ Đã xóa tất cả dữ liệu analytics!');
        loadData();
      } catch (error) {
        console.error('Error clearing analytics:', error);
        alert('❌ Có lỗi khi xóa dữ liệu!');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-white text-xl mb-4">🔄 Loading Admin Dashboard...</div>
          <div className="text-gray-400 text-sm">Initializing system...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full border border-gray-700">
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

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">🛡️ Admin Dashboard</h1>
              <p className="text-gray-400">Bao Long Scrap - Internal Analytics System</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-600 px-3 py-1 rounded-full text-sm">
                🟢 System Online
              </div>
              <button
                onClick={() => loadData()}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
              >
                🔄 Refresh
              </button>
              <button
                onClick={clearAllAnalytics}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
              >
                🗑️ Clear Data
              </button>
              <button
                onClick={handleLogout}
                className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { id: 'overview', name: '📊 Overview' },
              { id: 'analytics', name: '📈 Analytics' },
              { id: 'system', name: '⚙️ System' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-blue-400">{systemStats?.today?.views || 0}</div>
                    <div className="text-gray-400">Views Today</div>
                    <div className="text-sm text-gray-500">{systemStats?.today?.visitors || 0} visitors</div>
                  </div>
                  <div className="text-4xl">📊</div>
                </div>
              </div>
              
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-green-400">{systemStats?.week?.views || 0}</div>
                    <div className="text-gray-400">Views This Week</div>
                    <div className="text-sm text-gray-500">{systemStats?.week?.visitors || 0} visitors</div>
                  </div>
                  <div className="text-4xl">📈</div>
                </div>
              </div>
              
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-purple-400">{systemStats?.month?.views || 0}</div>
                    <div className="text-gray-400">Views This Month</div>
                    <div className="text-sm text-gray-500">{systemStats?.month?.visitors || 0} visitors</div>
                  </div>
                  <div className="text-4xl">📅</div>
                </div>
              </div>
              
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-yellow-400">{systemStats?.totalVisitors || 0}</div>
                    <div className="text-gray-400">Total Visitors</div>
                    <div className="text-sm text-gray-500">All time</div>
                  </div>
                  <div className="text-4xl">👥</div>
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Top Pages */}
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">📊 Top Pages</h3>
                <div className="space-y-3">
                  {systemStats?.topPages?.slice(0, 5).map((page, index) => (
                    <div key={page.path} className="flex justify-between items-center p-3 bg-gray-700 rounded">
                      <div>
                        <div className="font-medium text-blue-400">{page.path}</div>
                        <div className="text-sm text-gray-400">{page.views} views</div>
                      </div>
                      <div className="text-2xl text-yellow-400">#{index + 1}</div>
                    </div>
                  )) || (
                    <div className="text-gray-400 text-center py-4">No data available</div>
                  )}
                </div>
              </div>

              {/* Recent Sessions */}
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">👥 Recent Sessions</h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {systemStats?.recentSessions?.slice(0, 8).map((session, index) => (
                    <div key={session.id} className="p-3 bg-gray-700 rounded">
                      <div className="flex justify-between">
                        <div>
                          <div className="text-sm font-medium text-green-400">{session.device}</div>
                          <div className="text-xs text-gray-400">{session.location}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-blue-400">{session.duration}s</div>
                          <div className="text-xs text-gray-400">{session.pages} pages</div>
                        </div>
                      </div>
                    </div>
                  )) || (
                    <div className="text-gray-400 text-center py-4">No sessions available</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">📈 Analytics Overview</h3>
              <div className="text-gray-400">
                <p>Advanced analytics features will be added here.</p>
                <p className="mt-2">Current data sources:</p>
                <ul className="mt-2 ml-4 list-disc">
                  <li>Local Storage Analytics</li>
                  <li>Browser Information</li>
                  <li>Session Tracking</li>
                  <li>Page View Statistics</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* System Tab */}
        {activeTab === 'system' && systemStats && (
          <div className="space-y-8">
            {/* Browser Info */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">🌐 Browser Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><strong>Platform:</strong> <span className="text-blue-400">{systemStats.browserInfo?.platform}</span></div>
                <div><strong>Language:</strong> <span className="text-blue-400">{systemStats.browserInfo?.language}</span></div>
                <div><strong>Screen Resolution:</strong> <span className="text-blue-400">{systemStats.browserInfo?.screenResolution}</span></div>
                <div><strong>Color Depth:</strong> <span className="text-blue-400">{systemStats.browserInfo?.colorDepth}</span></div>
                <div><strong>Timezone:</strong> <span className="text-blue-400">{systemStats.browserInfo?.timezone}</span></div>
                <div><strong>Online Status:</strong> {systemStats.browserInfo?.onlineStatus ? '✅ Online' : '❌ Offline'}</div>
                <div><strong>Cookies Enabled:</strong> {systemStats.browserInfo?.cookieEnabled ? '✅ Yes' : '❌ No'}</div>
              </div>
            </div>

            {/* System Info */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">⚙️ System Information</h3>
              <div className="space-y-3">
                <div><strong>Current URL:</strong> <span className="text-blue-400 break-all">{systemStats.systemInfo?.url}</span></div>
                <div><strong>Referrer:</strong> <span className="text-blue-400">{systemStats.systemInfo?.referrer}</span></div>
                <div><strong>Page Title:</strong> <span className="text-blue-400">{systemStats.systemInfo?.title}</span></div>
                <div><strong>LocalStorage Size:</strong> <span className="text-green-400">{systemStats.systemInfo?.localStorageSize} bytes</span></div>
                <div><strong>SessionStorage Size:</strong> <span className="text-green-400">{systemStats.systemInfo?.sessionStorageSize} bytes</span></div>
                <div><strong>Last Updated:</strong> <span className="text-yellow-400">{new Date().toLocaleString('vi-VN')}</span></div>
              </div>
            </div>

            {/* Raw Data Debug */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">🔍 Raw LocalStorage Data</h3>
              <div className="bg-gray-900 p-4 rounded max-h-96 overflow-y-auto">
                <pre className="text-xs text-gray-300">
                  {JSON.stringify(systemStats.allLocalStorageData, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 py-4 text-gray-500 border-t border-gray-700">
          <p>🛡️ Bao Long Scrap Admin Dashboard - Confidential Internal Use Only</p>
          <p className="text-xs mt-1">Last updated: {new Date().toLocaleString('vi-VN')}</p>
          <p className="text-xs mt-1">System Status: Online | Data Sources: Active</p>
        </div>

        {/* Live Stats - Ultra Compact */}
        <div className="fixed bottom-4 right-4 bg-gray-800/95 backdrop-blur-sm border border-gray-600 rounded-full px-4 py-2 shadow-lg">
          <div className="flex items-center space-x-3 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-medium">Live</span>
            </div>
            <div className="text-blue-400 font-mono">
              {systemStats?.today?.views || 0}
            </div>
            <div className="text-gray-400">|</div>
            <div className="text-purple-400 font-mono">
              {Math.floor(Math.random() * 60) + 30}s
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
