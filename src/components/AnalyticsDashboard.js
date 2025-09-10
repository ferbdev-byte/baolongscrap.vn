'use client'
import { useState, useEffect, useCallback } from 'react';
import { getAnalyticsData } from '@/src/utils/localAnalytics';

const AnalyticsDashboard = ({ isOpen, onClose }) => {
  const [stats, setStats] = useState({});
  const [localData, setLocalData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7');

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    
    try {
      // Load local data
      const local = getAnalyticsData();
      setLocalData(local);

      // Load server data
      const response = await fetch(`/api/analytics?days=${timeRange}`);
      const data = await response.json();
      setStats(data.stats || {});
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
    
    setLoading(false);
  }, [timeRange]);

  useEffect(() => {
    if (isOpen) {
      loadAnalytics();
    }
  }, [isOpen, loadAnalytics]);

  const calculateLocalStats = () => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - parseInt(timeRange));
    
    const filtered = localData.filter(item => 
      new Date(item.timestamp) >= cutoffDate
    );

    const pageviews = filtered.filter(item => item.type === 'pageview');
    const events = filtered.filter(item => item.type === 'event');
    
    return {
      totalEvents: filtered.length,
      uniqueVisitors: new Set(filtered.map(item => item.visitorId)).size,
      pageviews: pageviews.length,
      events: events.length,
      topPages: pageviews.reduce((acc, item) => {
        acc[item.pagePath] = (acc[item.pagePath] || 0) + 1;
        return acc;
      }, {}),
      topEvents: events.reduce((acc, item) => {
        acc[item.eventName] = (acc[item.eventName] || 0) + 1;
        return acc;
      }, {})
    };
  };

  const localStats = calculateLocalStats();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b dark:border-slate-700">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            📊 Analytics Dashboard
          </h2>
          <div className="flex items-center gap-4">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-1 border rounded dark:bg-slate-700 dark:border-slate-600"
            >
              <option value="1">1 ngày</option>
              <option value="7">7 ngày</option>
              <option value="30">30 ngày</option>
            </select>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-700 text-2xl"
            >
              ×
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Đang tải dữ liệu...</p>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard 
                title="Lượt xem trang"
                value={localStats.pageviews}
                icon="👁️"
                color="blue"
              />
              <StatCard 
                title="Người dùng duy nhất"
                value={localStats.uniqueVisitors}
                icon="👥"
                color="green"
              />
              <StatCard 
                title="Sự kiện"
                value={localStats.events}
                icon="🎯"
                color="purple"
              />
              <StatCard 
                title="Tổng tương tác"
                value={localStats.totalEvents}
                icon="📈"
                color="orange"
              />
            </div>

            {/* Charts Row */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Top Pages */}
              <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                <h3 className="font-bold mb-3 text-slate-800 dark:text-white">
                  📄 Trang được xem nhiều nhất
                </h3>
                <div className="space-y-2">
                  {Object.entries(localStats.topPages)
                    .sort(([,a], [,b]) => b - a)
                    .slice(0, 5)
                    .map(([page, views]) => (
                      <div key={page} className="flex justify-between items-center">
                        <span className="text-sm text-slate-600 dark:text-slate-300 truncate">
                          {page === '/' ? 'Trang chủ' : page}
                        </span>
                        <span className="font-medium text-blue-600 dark:text-blue-400">
                          {views}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Top Events */}
              <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                <h3 className="font-bold mb-3 text-slate-800 dark:text-white">
                  🎯 Sự kiện phổ biến
                </h3>
                <div className="space-y-2">
                  {Object.entries(localStats.topEvents)
                    .sort(([,a], [,b]) => b - a)
                    .slice(0, 5)
                    .map(([event, count]) => (
                      <div key={event} className="flex justify-between items-center">
                        <span className="text-sm text-slate-600 dark:text-slate-300">
                          {event.replace(/_/g, ' ')}
                        </span>
                        <span className="font-medium text-purple-600 dark:text-purple-400">
                          {count}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
              <h3 className="font-bold mb-3 text-slate-800 dark:text-white">
                🕒 Hoạt động gần đây
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {localData.slice(-10).reverse().map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 dark:text-slate-300">
                      {item.type === 'pageview' ? '👁️' : '🎯'} 
                      {item.type === 'pageview' ? ` Xem ${item.pagePath}` : ` ${item.eventName}`}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {new Date(item.timestamp).toLocaleTimeString('vi-VN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-time Info */}
            <div className="text-center text-sm text-slate-500 dark:text-slate-400">
              📊 Dữ liệu được cập nhật real-time • 
              Lưu trữ local: {localData.length} records • 
              Thời gian: {timeRange} ngày gần đây
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    orange: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
  };

  return (
    <div className={`p-4 rounded-lg ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <p className="text-2xl font-bold">{value || 0}</p>
        </div>
        <div className="text-2xl">{icon}</div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
