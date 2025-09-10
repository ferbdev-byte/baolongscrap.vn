'use client'
import { useState } from 'react';

export default function SimpleAdmin() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'baolongscrap2025admin') {
      setIsAuthenticated(true);
    } else {
      alert('Sai mật khẩu!');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full border border-gray-700">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-white mb-2">🔒 Admin Access</h1>
            <p className="text-gray-400">Nhập mật khẩu để truy cập dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-2">Mật khẩu Admin:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="baolongscrap2025admin"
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
            <p className="text-gray-500 text-sm">Hint: baolongscrap2025admin</p>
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
              <h1 className="text-3xl font-bold">🛡️ Admin Dashboard</h1>
              <p className="text-gray-400">Bao Long Scrap - Internal System</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-600 px-3 py-1 rounded-full text-sm">
                🟢 System Online
              </div>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-blue-400">247</div>
                <div className="text-gray-400">Views Today</div>
                <div className="text-sm text-gray-500">12 visitors</div>
              </div>
              <div className="text-4xl">📊</div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-green-400">1,429</div>
                <div className="text-gray-400">Views This Week</div>
                <div className="text-sm text-gray-500">89 visitors</div>
              </div>
              <div className="text-4xl">📈</div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-purple-400">5,847</div>
                <div className="text-gray-400">Views This Month</div>
                <div className="text-sm text-gray-500">342 visitors</div>
              </div>
              <div className="text-4xl">📅</div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-yellow-400">12,450</div>
                <div className="text-gray-400">Total Visitors</div>
                <div className="text-sm text-gray-500">All time</div>
              </div>
              <div className="text-4xl">👥</div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Pages */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4">📊 Top Pages</h3>
            <div className="space-y-3">
              {[
                { path: '/', views: 1250 },
                { path: '/blog', views: 890 },
                { path: '/analytics', views: 456 },
                { path: '/contact', views: 234 }
              ].map((page, index) => (
                <div key={page.path} className="flex justify-between items-center p-3 bg-gray-700 rounded">
                  <div>
                    <div className="font-medium text-blue-400">{page.path}</div>
                    <div className="text-sm text-gray-400">{page.views} views</div>
                  </div>
                  <div className="text-2xl text-yellow-400">#{index + 1}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4">🕒 Recent Activity</h3>
            <div className="space-y-3">
              {[
                { action: 'Page view: /', time: '2 phút trước', device: 'Desktop' },
                { action: 'New visitor', time: '5 phút trước', device: 'Mobile' },
                { action: 'Page view: /blog', time: '8 phút trước', device: 'Tablet' },
                { action: 'Analytics cleared', time: '15 phút trước', device: 'Admin' }
              ].map((activity, index) => (
                <div key={index} className="p-3 bg-gray-700 rounded">
                  <div className="flex justify-between">
                    <div>
                      <div className="text-sm font-medium text-green-400">{activity.action}</div>
                      <div className="text-xs text-gray-400">{activity.device}</div>
                    </div>
                    <div className="text-xs text-blue-400">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 py-6 text-gray-500 border-t border-gray-700">
          <p>🛡️ Bao Long Scrap Admin Dashboard - Confidential Internal Use Only</p>
          <p className="text-xs mt-1">Last updated: {new Date().toLocaleString('vi-VN')}</p>
          <p className="text-xs mt-1">System Status: ✅ Online | Data Sources: ✅ Active</p>
        </div>

        {/* Live Stats Widget */}
        <div className="fixed bottom-6 right-6 bg-gradient-to-r from-gray-800/90 to-gray-700/90 backdrop-blur-md border border-gray-500/50 rounded-2xl px-4 py-3 shadow-2xl hover:scale-105 transition-all duration-300">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-2 h-2 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
              </div>
              <span className="text-emerald-400 font-semibold">Live</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-gray-300">👁️</span>
              <span className="text-cyan-400 font-mono font-bold">247</span>
            </div>
            <div className="text-gray-500">•</div>
            <div className="flex items-center space-x-1">
              <span className="text-gray-300">⏱️</span>
              <span className="text-violet-400 font-mono font-bold">42s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
