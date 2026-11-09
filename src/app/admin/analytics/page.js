'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import {
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  MousePointerClick,
  Clock,
  Globe,
  BarChart3,
  Calendar,
  Download,
  RefreshCw,
  Activity,
  Target,
  Zap,
} from 'lucide-react';
import dynamic from 'next/dynamic';

const VisitorsLineChart = dynamic(() => import('@/src/components/admin/Charts').then(mod => mod.VisitorsLineChart), { ssr: false });
const PageViewsBarChart = dynamic(() => import('@/src/components/admin/Charts').then(mod => mod.PageViewsBarChart), { ssr: false });
const TrafficSourcesChart = dynamic(() => import('@/src/components/admin/Charts').then(mod => mod.TrafficSourcesChart), { ssr: false });
const DevicesChart = dynamic(() => import('@/src/components/admin/Charts').then(mod => mod.DevicesChart), { ssr: false });

export default function AnalyticsPage() {
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [dateRange, setDateRange] = useState('7d');
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    try {
      setRefreshing(true);
      // TODO: Fetch from GA4 API or Supabase analytics table
      // Simulated analytics data
      const dummyData = {
        overview: {
          totalVisitors: 12547,
          pageViews: 45823,
          avgSessionDuration: 245, // seconds
          bounceRate: 42.3,
          conversions: 156,
          conversionRate: 3.2,
        },
        trends: {
          visitors: {
            current: 12547,
            previous: 11234,
            change: 11.7,
          },
          pageViews: {
            current: 45823,
            previous: 42190,
            change: 8.6,
          },
          conversions: {
            current: 156,
            previous: 142,
            change: 9.9,
          },
          bounceRate: {
            current: 42.3,
            previous: 45.8,
            change: -7.6,
          },
        },
        topPages: [
          { path: '/', title: 'Trang chủ', views: 8234, duration: 185 },
          {
            path: '/dich-vu-tieu-huy-tai-lieu',
            title: 'Dịch vụ tiêu hủy tài liệu',
            views: 5421,
            duration: 342,
          },
          { path: '/thu-mua-phe-lieu', title: 'Thu mua phế liệu', views: 4123, duration: 298 },
          { path: '/lien-he', title: 'Liên hệ', views: 3891, duration: 156 },
          { path: '/gioi-thieu', title: 'Giới thiệu', views: 2654, duration: 223 },
        ],
        traffic: [
          { source: 'Organic Search', visitors: 5234, percentage: 41.7 },
          { source: 'Direct', visitors: 3421, percentage: 27.3 },
          { source: 'Social Media', visitors: 2134, percentage: 17.0 },
          { source: 'Referral', visitors: 1234, percentage: 9.8 },
          { source: 'Email', visitors: 524, percentage: 4.2 },
        ],
        devices: [
          { type: 'Mobile', visitors: 7234, percentage: 57.7 },
          { type: 'Desktop', visitors: 4123, percentage: 32.9 },
          { type: 'Tablet', visitors: 1190, percentage: 9.4 },
        ],
        realTime: {
          activeUsers: 47,
          topPages: [
            { path: '/', users: 18 },
            { path: '/dich-vu-tieu-huy-tai-lieu', users: 12 },
            { path: '/thu-mua-phe-lieu', users: 8 },
            { path: '/lien-he', users: 5 },
            { path: '/gioi-thieu', users: 4 },
          ],
        },
        chartData: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          visitors: [1820, 1950, 2100, 1890, 2200, 2400, 1987],
          pageViews: [6543, 7123, 7834, 6789, 8234, 8891, 7409],
        },
      };

      setAnalytics(dummyData);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const formatNumber = num => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const formatDuration = seconds => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const renderTrendIcon = change => {
    if (change > 0) {
      return <TrendingUp className="w-4 h-4 text-green-400" />;
    } else if (change < 0) {
      return <TrendingDown className="w-4 h-4 text-red-400" />;
    }
    return null;
  };

  const getTrendColor = change => {
    if (change > 0) return 'text-green-400';
    if (change < 0) return 'text-red-400';
    return 'text-muted-foreground';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Đang tải analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Theo dõi hiệu suất website và hành vi người dùng</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={e => setDateRange(e.target.value)}
            className="px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-ring/50 transition-all"
          >
            <option value="24h">24 giờ qua</option>
            <option value="7d">7 ngày qua</option>
            <option value="30d">30 ngày qua</option>
            <option value="90d">90 ngày qua</option>
          </select>
          <button
            onClick={fetchAnalytics}
            disabled={refreshing}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-medium rounded-xl transition-all duration-300 disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={() => alert('Export functionality coming soon!')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      {/* Real-time Stats */}
      <div className="backdrop-blur-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-primary/20 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <Activity className="w-6 h-6 text-green-400" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse"></span>
          </div>
          <h2 className="text-xl font-bold text-white">Real-time</h2>
        </div>
        <div className="flex items-end gap-2">
          <span className="text-4xl font-bold text-green-400">
            {analytics.realTime.activeUsers}
          </span>
          <span className="text-muted-foreground mb-2">người dùng đang online</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {analytics.realTime.topPages.map((page, idx) => (
            <div
              key={idx}
              className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm"
            >
              <span className="text-muted-foreground">{page.path}</span>
              <span className="ml-2 text-green-400 font-medium">{page.users} users</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Visitors */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-blue-500/10">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div className="flex items-center gap-1.5">
              {renderTrendIcon(analytics.trends.visitors.change)}
              <span
                className={`text-sm font-medium ${getTrendColor(analytics.trends.visitors.change)}`}
              >
                {Math.abs(analytics.trends.visitors.change)}%
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Tổng lượt truy cập</p>
          <p className="text-3xl font-bold text-white">
            {formatNumber(analytics.overview.totalVisitors)}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            So với kỳ trước: {formatNumber(analytics.trends.visitors.previous)}
          </p>
        </div>

        {/* Page Views */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-purple-500/10">
              <Eye className="w-6 h-6 text-purple-400" />
            </div>
            <div className="flex items-center gap-1.5">
              {renderTrendIcon(analytics.trends.pageViews.change)}
              <span
                className={`text-sm font-medium ${getTrendColor(analytics.trends.pageViews.change)}`}
              >
                {Math.abs(analytics.trends.pageViews.change)}%
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Lượt xem trang</p>
          <p className="text-3xl font-bold text-white">
            {formatNumber(analytics.overview.pageViews)}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            So với kỳ trước: {formatNumber(analytics.trends.pageViews.previous)}
          </p>
        </div>

        {/* Conversions */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <Target className="w-6 h-6 text-green-400" />
            </div>
            <div className="flex items-center gap-1.5">
              {renderTrendIcon(analytics.trends.conversions.change)}
              <span
                className={`text-sm font-medium ${getTrendColor(analytics.trends.conversions.change)}`}
              >
                {Math.abs(analytics.trends.conversions.change)}%
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Chuyển đổi</p>
          <p className="text-3xl font-bold text-white">
            {formatNumber(analytics.overview.conversions)}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Tỷ lệ: {analytics.overview.conversionRate}%</p>
        </div>

        {/* Bounce Rate */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-cta/10">
              <Zap className="w-6 h-6 text-orange-400" />
            </div>
            <div className="flex items-center gap-1.5">
              {renderTrendIcon(-analytics.trends.bounceRate.change)}
              <span
                className={`text-sm font-medium ${getTrendColor(-analytics.trends.bounceRate.change)}`}
              >
                {Math.abs(analytics.trends.bounceRate.change)}%
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Tỷ lệ thoát</p>
          <p className="text-3xl font-bold text-white">{analytics.overview.bounceRate}%</p>
          <p className="text-xs text-muted-foreground mt-2">
            Thời gian trung bình: {formatDuration(analytics.overview.avgSessionDuration)}
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visitors Line Chart */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Lượt truy cập theo ngày</h3>
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <div className="h-[300px]">
            <VisitorsLineChart data={analytics.chartData} />
          </div>
        </div>

        {/* Page Views Bar Chart */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Lượt xem trang theo ngày</h3>
            <Eye className="w-5 h-5 text-purple-400" />
          </div>
          <div className="h-[300px]">
            <PageViewsBarChart data={analytics.chartData} />
          </div>
        </div>
      </div>

      {/* Top Pages */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
        <h3 className="text-lg font-bold text-white mb-6">Trang được xem nhiều nhất</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Trang</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                  Lượt xem
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                  Thời gian TB
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">% Tổng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {analytics.topPages.map((page, idx) => {
                const percentage = (page.views / analytics.overview.pageViews) * 100;

                return (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-white font-medium">{page.title}</p>
                        <p className="text-sm text-muted-foreground">{page.path}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right text-white font-medium">
                      {formatNumber(page.views)}
                    </td>
                    <td className="py-4 px-4 text-right text-muted-foreground">
                      {formatDuration(page.duration)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-blue-400 font-medium">{percentage.toFixed(1)}%</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Traffic Sources & Devices - Doughnut Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Sources Doughnut */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Nguồn truy cập</h3>
            <Globe className="w-5 h-5 text-blue-400" />
          </div>
          <div className="h-[300px] flex items-center justify-center">
            <TrafficSourcesChart data={analytics.traffic} />
          </div>
          <div className="mt-6 space-y-3">
            {analytics.traffic.map((source, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{source.source}</span>
                <span className="text-white font-medium">
                  {formatNumber(source.visitors)} ({source.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Devices Doughnut */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Thiết bị truy cập</h3>
            <BarChart3 className="w-5 h-5 text-purple-400" />
          </div>
          <div className="h-[300px] flex items-center justify-center">
            <DevicesChart data={analytics.devices} />
          </div>
          <div className="mt-6 space-y-3">
            {analytics.devices.map((device, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{device.type}</span>
                <span className="text-white font-medium">
                  {formatNumber(device.visitors)} ({device.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
