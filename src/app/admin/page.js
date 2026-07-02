'use client';

import { useState, useEffect } from 'react';
import {
  FileText,
  Mail,
  Eye,
  TrendingUp,
  ArrowRight,
  Plus,
  MessageSquare,
  Sparkles,
  ExternalLink,
  Clock,
  BarChart3,
  Zap,
  Crown,
  Inbox,
} from 'lucide-react';
import Link from 'next/link';

// Mini sparkline component (no external deps needed)
function Sparkline({ data, color = '#10b981', height = 40 }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const w = 100;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${height - ((v - min) / range) * (height - 4)}`)
    .join(' ');

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }}>
      <defs>
        <linearGradient id={`sparkGrad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${height} ${points} ${w},${height}`}
        fill={`url(#sparkGrad-${color.replace('#', '')})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [topPosts, setTopPosts] = useState([]);
  const [recentContacts, setRecentContacts] = useState([]);
  const [aiBrief, setAiBrief] = useState({ brief: null, greeting: '', loading: true });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch real stats
    fetch('/api/admin/dashboard-stats')
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          setStats(data.stats);
          setChartData(data.chartData);
          setTopPosts(data.topPosts);
          setRecentContacts(data.recentContacts);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    // Fetch AI brief (non-blocking)
    fetch('/api/admin/ai-brief')
      .then(r => r.json())
      .then(data => {
        setAiBrief({ brief: data.brief, greeting: data.greeting || '', loading: false });
      })
      .catch(() => setAiBrief(prev => ({ ...prev, loading: false })));
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6 animate-pulse">
        <div className="h-28 bg-slate-100 rounded-2xl" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-slate-100 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 h-64 bg-slate-100 rounded-2xl" />
          <div className="h-64 bg-slate-100 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* ═══════════════════════════════════════════════════
          ROW 1: AI BRIEF — Bento Card Full Width
          ═══════════════════════════════════════════════════ */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                AI Brief
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight mb-2">{greeting}! 👋</h2>
            {aiBrief.loading ? (
              <div className="flex items-center gap-2 text-slate-400">
                <div className="w-4 h-4 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin" />
                <span className="text-sm">Đang phân tích dữ liệu...</span>
              </div>
            ) : aiBrief.brief ? (
              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
                {aiBrief.brief}
              </p>
            ) : (
              <p className="text-slate-400 text-sm">
                Hôm nay có {stats?.unreadContacts || 0} tin nhắn chưa đọc và{' '}
                {stats?.pendingComments || 0} bình luận chờ duyệt.
              </p>
            )}
          </div>

          {/* Quick actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link
              href="/admin/blogs/create"
              className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl transition-all text-sm shadow-lg shadow-emerald-500/20 hover:shadow-emerald-400/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              Viết bài mới
            </Link>
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-xl transition-all text-sm border border-white/10"
            >
              <ExternalLink className="w-4 h-4" />
              Website
            </Link>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          ROW 2: BENTO STAT CARDS — 4 Columns
          ═══════════════════════════════════════════════════ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card: Total Blogs */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <Link
              href="/admin/blogs"
              className="text-xs text-slate-400 hover:text-blue-600 font-bold transition-colors"
            >
              Xem →
            </Link>
          </div>
          <p className="text-3xl font-black text-slate-900 tracking-tighter">
            {stats?.totalBlogs || 0}
          </p>
          <p className="text-xs font-bold text-slate-500 mt-1">Bài viết</p>
        </div>

        {/* Card: Total Views */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Eye className="w-5 h-5 text-emerald-600" />
            </div>
            <Link
              href="/admin/blogs/analytics"
              className="text-xs text-slate-400 hover:text-emerald-600 font-bold transition-colors"
            >
              Xem →
            </Link>
          </div>
          <p className="text-3xl font-black text-slate-900 tracking-tighter">
            {(stats?.totalViews || 0).toLocaleString()}
          </p>
          <p className="text-xs font-bold text-slate-500 mt-1">Lượt xem</p>
        </div>

        {/* Card: Unread Contacts */}
        <div
          className={`border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group ${
            (stats?.unreadContacts || 0) > 0
              ? 'bg-orange-50/50 border-orange-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
                (stats?.unreadContacts || 0) > 0 ? 'bg-orange-100' : 'bg-slate-50'
              }`}
            >
              <Mail
                className={`w-5 h-5 ${(stats?.unreadContacts || 0) > 0 ? 'text-orange-600' : 'text-slate-400'}`}
              />
            </div>
            <Link
              href="/admin/contacts"
              className="text-xs text-slate-400 hover:text-orange-600 font-bold transition-colors"
            >
              Xem →
            </Link>
          </div>
          <p className="text-3xl font-black text-slate-900 tracking-tighter">
            {stats?.unreadContacts || 0}
          </p>
          <p className="text-xs font-bold text-slate-500 mt-1">Tin nhắn chờ</p>
        </div>

        {/* Card: Pending Comments */}
        <div
          className={`border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group ${
            (stats?.pendingComments || 0) > 0
              ? 'bg-purple-50/50 border-purple-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
                (stats?.pendingComments || 0) > 0 ? 'bg-purple-100' : 'bg-slate-50'
              }`}
            >
              <MessageSquare
                className={`w-5 h-5 ${(stats?.pendingComments || 0) > 0 ? 'text-purple-600' : 'text-slate-400'}`}
              />
            </div>
            <Link
              href="/admin/blogs/comments"
              className="text-xs text-slate-400 hover:text-purple-600 font-bold transition-colors"
            >
              Xem →
            </Link>
          </div>
          <p className="text-3xl font-black text-slate-900 tracking-tighter">
            {stats?.pendingComments || 0}
          </p>
          <p className="text-xs font-bold text-slate-500 mt-1">Bình luận chờ</p>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          ROW 3: BENTO — Chart (2/3) + Top Posts (1/3)
          ═══════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Traffic Chart Card — Spans 2 cols */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-black text-slate-900 tracking-tight">Lượt xem 7 ngày</h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Xu hướng truy cập blog</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 rounded-lg">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold text-emerald-700">
                {chartData.reduce((sum, d) => sum + d.views, 0)} views
              </span>
            </div>
          </div>

          {/* Chart */}
          <div className="relative">
            <Sparkline data={chartData.map(d => d.views)} color="#10b981" height={120} />
            {/* X-axis labels */}
            <div className="flex justify-between mt-2">
              {chartData.map((d, i) => (
                <span key={i} className="text-[10px] font-bold text-slate-400 text-center flex-1">
                  {d.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Top Posts Card — 1 col */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Crown className="w-4 h-4 text-amber-500" />
            <h3 className="font-black text-slate-900 tracking-tight">Top bài viết</h3>
          </div>

          <div className="space-y-3">
            {topPosts.length > 0 ? (
              topPosts.map((post, i) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  target="_blank"
                  className="flex items-start gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                >
                  <span
                    className={`flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black ${
                      i === 0
                        ? 'bg-amber-100 text-amber-700'
                        : i === 1
                          ? 'bg-slate-100 text-slate-600'
                          : 'bg-slate-50 text-slate-400'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors">
                      {post.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 font-medium">
                      {(post.views || 0).toLocaleString()} lượt xem
                    </p>
                  </div>
                </Link>
              ))
            ) : (
              <p className="text-sm text-slate-400 text-center py-4">Chưa có dữ liệu</p>
            )}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          ROW 4: BENTO — Inbox Preview (2/3) + Quick Actions (1/3)
          ═══════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Inbox Preview — 2 cols */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Inbox className="w-4 h-4 text-slate-400" />
              <h3 className="font-black text-slate-900 tracking-tight">Hộp thư đến</h3>
              {(stats?.unreadContacts || 0) > 0 && (
                <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-bold rounded-md">
                  {stats.unreadContacts} mới
                </span>
              )}
            </div>
            <Link
              href="/admin/contacts"
              className="text-xs text-slate-500 hover:text-slate-900 font-bold flex items-center gap-1 transition-colors"
            >
              Tất cả <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {recentContacts.length > 0 ? (
              recentContacts.map(contact => (
                <div
                  key={contact.id}
                  className="px-6 py-4 hover:bg-slate-50/80 transition-colors flex items-start gap-4"
                >
                  {/* Avatar */}
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-black ${
                      !contact.is_read
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {contact.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p
                        className={`text-sm truncate ${!contact.is_read ? 'font-black text-slate-900' : 'font-bold text-slate-600'}`}
                      >
                        {contact.name || 'Khách'}
                      </p>
                      {!contact.is_read && (
                        <span className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-slate-700 font-medium truncate mt-0.5">
                      {contact.subject || contact.message?.substring(0, 60) || 'Không có tiêu đề'}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(contact.created_at).toLocaleDateString('vi-VN', {
                        day: '2-digit',
                        month: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-6 py-10 text-center">
                <Mail className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                <p className="text-sm text-slate-400 font-medium">Không có tin nhắn nào</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions — 1 col */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Zap className="w-4 h-4 text-amber-500" />
            <h3 className="font-black text-slate-900 tracking-tight">Thao tác nhanh</h3>
          </div>

          <div className="space-y-2.5">
            <Link
              href="/admin/blogs/create"
              className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 transition-all group"
            >
              <div className="w-9 h-9 bg-emerald-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Viết bài mới</p>
                <p className="text-[11px] text-slate-500 font-medium">Tạo nội dung SEO</p>
              </div>
            </Link>

            <Link
              href="/admin/contacts"
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 transition-all group"
            >
              <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Xem hộp thư</p>
                <p className="text-[11px] text-slate-500 font-medium">Liên hệ & yêu cầu</p>
              </div>
            </Link>

            <Link
              href="/admin/blogs/comments"
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 transition-all group"
            >
              <div className="w-9 h-9 bg-purple-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Duyệt bình luận</p>
                <p className="text-[11px] text-slate-500 font-medium">
                  {(stats?.pendingComments || 0) > 0
                    ? `${stats.pendingComments} đang chờ`
                    : 'Không có chờ duyệt'}
                </p>
              </div>
            </Link>

            <Link
              href="/admin/blogs/analytics"
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 transition-all group"
            >
              <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Phân tích Blog</p>
                <p className="text-[11px] text-slate-500 font-medium">Biểu đồ & thống kê</p>
              </div>
            </Link>

            <Link
              href="/admin/tracking"
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 transition-all group"
            >
              <div className="w-9 h-9 bg-slate-700 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Mã Tra Cứu</p>
                <p className="text-[11px] text-slate-500 font-medium">Quản lý tracking</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
