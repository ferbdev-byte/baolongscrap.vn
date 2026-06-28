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
  ArrowRight,
  Plus,
  MessageSquare,
  ShieldAlert,
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const supabase = createClient();
  const [stats, setStats] = useState({
    totalVisitors: 0,
    totalBlogs: 0,
    totalContacts: 0,
    unreadContacts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  const fetchStatsAndNotifications = async () => {
    try {
      // Gọi API lấy notifications
      const notifRes = await fetch('/api/notifications');
      if (notifRes.ok) {
        const data = await notifRes.json();
        setNotifications(data);
      }

      // Simulate API fetch cho các thống kê khác
      setStats({
        totalVisitors: 12547,
        totalBlogs: 36,
        totalContacts: 89,
        unreadContacts: 5,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatsAndNotifications();

    const channel = supabase
      .channel('admin_dashboard_realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'admin_notifications' },
        () => {
          fetchStatsAndNotifications();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  const handleDismissNotification = async id => {
    try {
      const res = await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setNotifications(prev => prev.map(n => (n.id === id ? { ...n, is_read: true } : n)));
      }
    } catch (error) {
      console.error('Lỗi khi xử lý thông báo:', error);
    }
  };

  const unreadNotifs = notifications.filter(n => !n.is_read);
  const readNotifs = notifications.filter(n => n.is_read).slice(0, 5); // Hiển thị 5 hoạt động gần nhất

  const statCards = [
    {
      title: 'Lượt truy cập',
      value: stats.totalVisitors.toLocaleString(),
      change: '+12.5%',
      trend: 'up',
      icon: Users,
    },
    {
      title: 'Tin nhắn chưa đọc',
      value: unreadNotifs.filter(n => n.type === 'contact').length,
      change: 'Cần xử lý',
      trend: 'neutral',
      icon: Mail,
      isAlert: true,
    },
    {
      title: 'Yêu cầu tiêu hủy',
      value: unreadNotifs.filter(n => n.type === 'destruction').length,
      change: 'Đang chờ',
      trend: 'neutral',
      icon: ShieldAlert,
      isAlert: true,
    },
    {
      title: 'Tổng bài viết',
      value: stats.totalBlogs,
      change: '+3 bài',
      trend: 'up',
      icon: FileText,
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-eco-200 border-t-eco-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Tổng quan hệ thống</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Hôm nay,{' '}
            {new Date().toLocaleDateString('vi-VN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/blogs/new"
            className="flex items-center gap-2 px-4 py-2 bg-eco-600 hover:bg-eco-700 text-white font-bold rounded-xl transition-all shadow-sm shadow-eco-200"
          >
            <Plus className="w-5 h-5" />
            Viết bài mới
          </Link>
        </div>
      </div>

      {/* Stats Grid - Minimalist */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className={`bg-white border rounded-xl p-5 shadow-sm transition-all duration-200 hover:shadow-md ${
                card.isAlert ? 'border-orange-200' : 'border-slate-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <p className="text-sm font-bold text-slate-500">{card.title}</p>
                <div
                  className={`p-2 rounded-lg ${card.isAlert ? 'bg-orange-50 text-orange-600' : 'bg-slate-50 text-slate-400'}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-black text-slate-900 tracking-tighter">{card.value}</p>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded-md ${
                    card.isAlert
                      ? 'bg-orange-100 text-orange-700'
                      : card.trend === 'up'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {card.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Command Center - Left Column */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Cần xử lý ngay
          </h3>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {unreadNotifs.map(notif => (
                <div
                  key={notif.id}
                  className="p-4 hover:bg-slate-50 transition-colors flex items-center gap-4"
                >
                  <div
                    className={`p-2 rounded-full flex-shrink-0 ${notif.type === 'contact' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}
                  >
                    {notif.type === 'contact' ? (
                      <Mail className="w-5 h-5" />
                    ) : (
                      <ShieldAlert className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 truncate">{notif.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-slate-600 font-medium">{notif.message}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs text-slate-500">
                        {new Date(notif.created_at).toLocaleString('vi-VN')}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Link
                      href={notif.type === 'contact' ? '/admin/contacts' : '/admin/tracking'}
                      className="px-3 py-1.5 text-sm font-bold text-eco-600 hover:bg-eco-50 rounded-lg transition-colors"
                    >
                      Xem
                    </Link>
                    <button
                      onClick={() => handleDismissNotification(notif.id)}
                      className="px-3 py-1.5 text-sm font-bold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Đã xử lý
                    </button>
                  </div>
                </div>
              ))}
              {unreadNotifs.length === 0 && (
                <div className="p-8 text-center text-slate-500 font-medium">
                  Không có công việc nào cần xử lý lúc này.
                </div>
              )}
            </div>
            <div className="bg-slate-50 p-3 text-center border-t border-slate-100">
              <Link
                href="/admin/contacts"
                className="text-sm font-bold text-slate-600 hover:text-slate-900 flex items-center justify-center gap-1"
              >
                Xem toàn bộ Hộp thư <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Activities - Right Column */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Hoạt động gần đây
          </h3>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
            <div className="space-y-6">
              {readNotifs.map((activity, index) => (
                <div key={activity.id} className="flex gap-4 relative">
                  {/* Timeline line */}
                  {index !== readNotifs.length - 1 && (
                    <div className="absolute left-3 top-8 bottom-[-24px] w-px bg-slate-200"></div>
                  )}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 leading-snug">
                      Đã xử lý: {activity.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {new Date(activity.created_at).toLocaleString('vi-VN')}
                    </p>
                  </div>
                </div>
              ))}
              {readNotifs.length === 0 && (
                <p className="text-sm text-slate-500 text-center">Chưa có hoạt động nào.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
