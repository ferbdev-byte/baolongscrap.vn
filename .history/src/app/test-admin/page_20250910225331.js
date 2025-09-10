'use client'

export default function TestAdmin() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">🛡️ Admin Dashboard Test</h1>
        
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-6">
          <h2 className="text-2xl font-bold mb-4">✅ System Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-600 p-4 rounded text-center">
              <div className="text-2xl font-bold">ONLINE</div>
              <div className="text-sm">Server Status</div>
            </div>
            <div className="bg-blue-600 p-4 rounded text-center">
              <div className="text-2xl font-bold">ACTIVE</div>
              <div className="text-sm">Dashboard</div>
            </div>
            <div className="bg-purple-600 p-4 rounded text-center">
              <div className="text-2xl font-bold">READY</div>
              <div className="text-sm">Analytics</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-6">
          <h2 className="text-2xl font-bold mb-4">📊 Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">123</div>
              <div className="text-gray-400">Views Today</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">456</div>
              <div className="text-gray-400">This Week</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">789</div>
              <div className="text-gray-400">This Month</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">999</div>
              <div className="text-gray-400">Total Users</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-2xl font-bold mb-4">🔗 Navigation</h2>
          <div className="space-y-2">
            <a href="/baolongscrap-noi-bo-admin-2025" className="block bg-blue-600 hover:bg-blue-700 p-3 rounded transition-colors">
              🛡️ Go to Real Admin Dashboard
            </a>
            <a href="/" className="block bg-gray-600 hover:bg-gray-700 p-3 rounded transition-colors">
              🏠 Back to Homepage
            </a>
            <a href="/analytics" className="block bg-green-600 hover:bg-green-700 p-3 rounded transition-colors">
              📈 Public Analytics
            </a>
          </div>
        </div>

        {/* Live Stats Widget */}
        <div className="fixed bottom-6 right-6 bg-gradient-to-r from-gray-800/90 to-gray-700/90 backdrop-blur-md border border-gray-500/50 rounded-2xl px-4 py-3 shadow-2xl">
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
              <span className="text-cyan-400 font-mono font-bold">42</span>
            </div>
            <div className="text-gray-500">•</div>
            <div className="flex items-center space-x-1">
              <span className="text-gray-300">⏱️</span>
              <span className="text-violet-400 font-mono font-bold">35s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
