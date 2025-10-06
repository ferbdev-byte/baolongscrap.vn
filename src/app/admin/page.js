'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import {
  Users,
  FileText,
  Mail,
  Eye,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

export default function AdminDashboard() {
  const supabase = createClient();
  const [stats, setStats] = useState({
    totalVisitors: 0,
    totalBlogs: 0,
    totalContacts: 0,
    unreadContacts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // TODO: Replace with real API calls
      // Simulated data for now
      setStats({
        totalVisitors: 12547,
        totalBlogs: 36,
        totalContacts: 89,
        unreadContacts: 5,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Tổng lượt truy cập',
      value: stats.totalVisitors.toLocaleString(),
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Bài viết Blog',
      value: stats.totalBlogs,
      change: '+3',
      trend: 'up',
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Tin nhắn',
      value: stats.totalContacts,
      change: `${stats.unreadContacts} mới`,
      trend: 'neutral',
      icon: Mail,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Tỷ lệ chuyển đổi',
      value: '3.2%',
      change: '+0.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'from-orange-500 to-yellow-500',
      bgColor: 'bg-orange-500/10',
    },
  ];

  const recentActivities = [
    {
      type: 'contact',
      title: 'Tin nhắn mới từ Nguyễn Văn A',
      time: '5 phút trước',
      status: 'unread',
    },
    {
      type: 'blog',
      title: 'Bài viết "Quy trình tiêu hủy tài liệu" được xuất bản',
      time: '2 giờ trước',
      status: 'success',
    },
    {
      type: 'contact',
      title: 'Tin nhắn mới từ Trần Thị B',
      time: '3 giờ trước',
      status: 'unread',
    },
    {
      type: 'analytics',
      title: 'Lượng truy cập tăng 15%',
      time: 'Hôm qua',
      status: 'info',
    },
  ];

  const quickActions = [
    {
      title: 'Tạo bài viết mới',
      description: 'Viết và xuất bản blog post',
      href: '/admin/blogs/new',
      icon: FileText,
      color: 'from-blue-600 to-purple-600',
    },
    {
      title: 'Xem tin nhắn',
      description: 'Quản lý contact messages',
      href: '/admin/contacts',
      icon: Mail,
      color: 'from-green-600 to-emerald-600',
    },
    {
      title: 'Xem Analytics',
      description: 'Phân tích dữ liệu website',
      href: '/admin/analytics',
      icon: BarChart3,
      color: 'from-purple-600 to-pink-600',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Chào mừng trở lại! 👋</h2>
            <p className="text-slate-400">
              Đây là tổng quan về hoạt động của website Bảo Long Scrap
            </p>
          </div>
          <div className="hidden md:block">
            <div className="text-right">
              <p className="text-sm text-slate-400">Hôm nay</p>
              <p className="text-2xl font-bold text-white">
                {new Date().toLocaleDateString('vi-VN', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          const TrendIcon = card.trend === 'up' ? TrendingUp : TrendingDown;

          return (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${card.bgColor}`}>
                  <Icon
                    className={`w-6 h-6 bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}
                  />
                </div>
                {card.trend !== 'neutral' && (
                  <TrendIcon
                    className={`w-5 h-5 ${card.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}
                  />
                )}
              </div>

              {/* Stats */}
              <div>
                <p className="text-sm text-slate-400 mb-1">{card.title}</p>
                <p className="text-3xl font-bold text-white mb-2">{card.value}</p>
                <p
                  className={`text-sm font-medium ${
                    card.trend === 'up'
                      ? 'text-green-400'
                      : card.trend === 'down'
                        ? 'text-red-400'
                        : 'text-blue-400'
                  }`}
                >
                  {card.change}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions & Recent Activities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            Thao tác nhanh
          </h3>
          <div className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <a
                  key={index}
                  href={action.href}
                  className="block p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${action.color}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {action.title}
                      </p>
                      <p className="text-sm text-slate-400">{action.description}</p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="lg:col-span-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-purple-400" />
            Hoạt động gần đây
          </h3>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => {
              const getStatusIcon = () => {
                switch (activity.status) {
                  case 'unread':
                    return <AlertCircle className="w-5 h-5 text-yellow-400" />;
                  case 'success':
                    return <CheckCircle className="w-5 h-5 text-green-400" />;
                  case 'info':
                    return <Eye className="w-5 h-5 text-blue-400" />;
                  default:
                    return <Clock className="w-5 h-5 text-slate-400" />;
                }
              };

              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200 border border-white/5"
                >
                  <div className="flex-shrink-0 mt-1">{getStatusIcon()}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{activity.title}</p>
                    <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* View All Button */}
          <button className="w-full mt-4 py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-white font-medium transition-all duration-300">
            Xem tất cả hoạt động →
          </button>
        </div>
      </div>

      {/* Charts Section - Placeholder */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-green-400" />
          Biểu đồ Analytics
        </h3>
        <div className="h-64 flex items-center justify-center bg-white/5 rounded-xl border border-white/10">
          <p className="text-slate-400">Biểu đồ sẽ được hiển thị ở đây (Chart.js integration)</p>
        </div>
      </div>
    </div>
  );
}
