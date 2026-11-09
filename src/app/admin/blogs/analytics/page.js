'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import {
  Eye,
  Heart,
  MessageCircle,
  TrendingUp,
  BarChart3,
  Calendar,
  ArrowUp,
  ArrowDown,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const LineChart = dynamic(() => import('recharts').then(mod => mod.LineChart), { ssr: false });
const Line = dynamic(() => import('recharts').then(mod => mod.Line), { ssr: false });
const BarChart = dynamic(() => import('recharts').then(mod => mod.BarChart), { ssr: false });
const Bar = dynamic(() => import('recharts').then(mod => mod.Bar), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const PieChart = dynamic(() => import('recharts').then(mod => mod.PieChart), { ssr: false });
const Pie = dynamic(() => import('recharts').then(mod => mod.Pie), { ssr: false });
const Cell = dynamic(() => import('recharts').then(mod => mod.Cell), { ssr: false });

export default function BlogAnalyticsPage() {
  const supabase = createClient();
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('total_views');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    fetchAnalytics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('blog_analytics')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAnalytics(data || []);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const sortedAnalytics = [...analytics].sort((a, b) => {
    const order = sortOrder === 'asc' ? 1 : -1;
    return (a[sortBy] - b[sortBy]) * order;
  });

  const totalStats = analytics.reduce(
    (acc, item) => ({
      views: acc.views + item.total_views,
      likes: acc.likes + item.total_likes,
      comments: acc.comments + item.total_comments,
    }),
    { views: 0, likes: 0, comments: 0 }
  );

  const topPosts = sortedAnalytics.slice(0, 5);

  const engagementData = sortedAnalytics.slice(0, 10).map(item => ({
    name: item.title.substring(0, 20) + '...',
    views: item.total_views,
    likes: item.total_likes,
    comments: item.total_comments,
  }));

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-foreground tracking-tight mb-2">Blog Analytics</h1>
          <p className="text-muted-foreground font-medium">Thống kê chi tiết về blog posts</p>
        </div>
        <Link
          href="/admin/blogs"
          className="px-6 py-3 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-xl shadow-sm transition-colors"
        >
          Quản lý Blog
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted-foreground mb-1">Tổng bài viết</p>
              <p className="text-3xl font-black text-foreground tracking-tight">
                {analytics.length}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-blue-500/15">
              <BarChart3 className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted-foreground mb-1">Tổng lượt xem</p>
              <p className="text-3xl font-black text-foreground tracking-tight">
                {totalStats.views.toLocaleString()}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-primary-soft">
              <Eye className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted-foreground mb-1">Tổng lượt thích</p>
              <p className="text-3xl font-black text-foreground tracking-tight">
                {totalStats.likes.toLocaleString()}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-pink-500/15">
              <Heart className="w-6 h-6 text-pink-400" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted-foreground mb-1">Tổng bình luận</p>
              <p className="text-3xl font-black text-foreground tracking-tight">
                {totalStats.comments.toLocaleString()}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-purple-500/15">
              <MessageCircle className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-foreground mb-4">Top 10 bài viết</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  color: '#0f172a',
                  fontWeight: 'bold',
                }}
              />
              <Bar dataKey="views" fill="#3b82f6" name="Lượt xem" radius={[4, 4, 0, 0]} />
              <Bar dataKey="likes" fill="#ec4899" name="Lượt thích" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-foreground mb-4">Top 5 bài viết theo lượt xem</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={topPosts.map((item, index) => ({
                  name: item.title.substring(0, 20) + '...',
                  value: item.total_views,
                }))}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {topPosts.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  color: '#0f172a',
                  fontWeight: 'bold',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Posts Table */}
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground">Tất cả bài viết</h3>
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-4 py-2 bg-muted/60 text-foreground/80 font-bold rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
            >
              <option value="total_views">Lượt xem</option>
              <option value="total_likes">Lượt thích</option>
              <option value="total_comments">Bình luận</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-2 bg-muted/60 text-foreground/80 rounded-lg border border-border hover:bg-muted transition-colors"
            >
              {sortOrder === 'asc' ? (
                <ArrowUp className="w-5 h-5" />
              ) : (
                <ArrowDown className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
            <p className="mt-4 font-medium text-muted-foreground">Đang tải...</p>
          </div>
        ) : sortedAnalytics.length === 0 ? (
          <div className="text-center py-12">
            <BarChart3 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="font-medium text-muted-foreground">Chưa có dữ liệu analytics</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/60">
                  <th className="text-left py-3 px-4 text-muted-foreground font-bold text-sm">Tiêu đề</th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-bold text-sm">
                    <Eye className="w-4 h-4 inline" />
                  </th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-bold text-sm">
                    <Heart className="w-4 h-4 inline" />
                  </th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-bold text-sm">
                    <MessageCircle className="w-4 h-4 inline" />
                  </th>
                  <th className="text-center py-3 px-4 text-muted-foreground font-bold text-sm">
                    Cập nhật
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedAnalytics.map(item => (
                  <tr
                    key={item.id}
                    className="border-b border-border hover:bg-muted/60 transition-colors last:border-0"
                  >
                    <td className="py-4 px-4">
                      <Link
                        href={`/blogs/${item.slug}`}
                        className="text-foreground font-bold hover:text-primary transition-colors"
                      >
                        {item.title}
                      </Link>
                    </td>
                    <td className="text-center py-4 px-4 font-medium text-foreground/80">
                      {item.total_views.toLocaleString()}
                    </td>
                    <td className="text-center py-4 px-4 font-medium text-foreground/80">
                      {item.total_likes.toLocaleString()}
                    </td>
                    <td className="text-center py-4 px-4 font-medium text-foreground/80">
                      {item.total_comments.toLocaleString()}
                    </td>
                    <td className="text-center py-4 px-4 text-muted-foreground text-sm font-medium">
                      {new Date(item.updated_at).toLocaleDateString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
