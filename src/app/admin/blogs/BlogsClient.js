'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Calendar,
  Tag,
  User,
  FileText,
  Clock,
  BarChart3,
  MessageCircle,
} from 'lucide-react';
import Link from 'next/link';
export default function BlogsClient({ initialBlogs }) {
  const supabase = createClient();
  const [blogs, setBlogs] = useState(initialBlogs || []);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Xử lý xóa bài viết
  const handleDelete = async () => {
    if (!blogToDelete) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/admin/blogs?id=${blogToDelete.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!data.success) {
        alert('Lỗi khi xóa bài viết: ' + (data.error || 'Unknown error'));
      } else {
        setBlogs(blogs.filter(b => b.id !== blogToDelete.id));
        setBlogToDelete(null);
      }
    } catch (err) {
      alert('Đã xảy ra lỗi hệ thống.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Filter blogs based on search and status
  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch =
      blog.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (blog.description || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      filterStatus === 'all' ||
      (filterStatus === 'published' && blog.is_published) ||
      (filterStatus === 'draft' && !blog.is_published);

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: blogs.length,
    published: blogs.filter(b => b.is_published).length,
    draft: blogs.filter(b => !b.is_published).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-foreground tracking-tight mb-2">Blog Posts</h1>
          <p className="text-muted-foreground font-medium">Quản lý tất cả bài viết blog</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/blogs/analytics"
            className="flex items-center gap-2 px-4 py-2.5 bg-card hover:bg-muted/60 text-foreground/80 font-bold rounded-xl border border-border hover:border-border transition-colors shadow-sm"
          >
            <BarChart3 className="w-4 h-4" />
            Analytics
          </Link>
          <Link
            href="/admin/blogs/comments"
            className="flex items-center gap-2 px-4 py-2.5 bg-card hover:bg-muted/60 text-foreground/80 font-bold rounded-xl border border-border hover:border-border transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Comments
          </Link>
          <Link
            href="/admin/blogs/create"
            className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-primary-foreground font-bold rounded-xl shadow-sm transition-colors"
          >
            <Plus className="w-5 h-5" />
            Tạo bài viết mới
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted-foreground mb-1">Tổng bài viết</p>
              <p className="text-3xl font-black text-foreground tracking-tight">{stats.total}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-500/15">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted-foreground mb-1">Đã xuất bản</p>
              <p className="text-3xl font-black text-foreground tracking-tight">{stats.published}</p>
            </div>
            <div className="p-3 rounded-xl bg-primary-soft">
              <Eye className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted-foreground mb-1">Bản nháp</p>
              <p className="text-3xl font-black text-foreground tracking-tight">{stats.draft}</p>
            </div>
            <div className="p-3 rounded-xl bg-orange-500/15">
              <EyeOff className="w-6 h-6 text-cta" />
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm bài viết..."
              className="w-full pl-12 pr-4 py-3 bg-muted/60 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-primary/50 transition-all font-medium"
            />
          </div>

          {/* Filter */}
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-muted/60 border border-border rounded-xl text-foreground/80 font-bold focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-primary/50 transition-all cursor-pointer"
            >
              <option value="all">Tất cả</option>
              <option value="published">Đã xuất bản</option>
              <option value="draft">Bản nháp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Blog List */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/60">
                <th className="text-left px-6 py-4 text-sm font-bold text-muted-foreground">Tiêu đề</th>
                <th className="text-left px-6 py-4 text-sm font-bold text-muted-foreground">Tác giả</th>
                <th className="text-left px-6 py-4 text-sm font-bold text-muted-foreground">Ngày tạo</th>
                <th className="text-left px-6 py-4 text-sm font-bold text-muted-foreground">Trạng thái</th>
                <th className="text-left px-6 py-4 text-sm font-bold text-muted-foreground">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <FileText className="w-12 h-12 text-slate-300" />
                      <p className="text-muted-foreground font-medium">
                        {searchQuery || filterStatus !== 'all'
                          ? 'Không tìm thấy bài viết nào'
                          : 'Chưa có bài viết nào'}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((blog, index) => (
                  <tr
                    key={blog.id}
                    className="border-b border-border hover:bg-muted/60 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-foreground mb-1">{blog.title}</p>
                        <p className="text-sm font-medium text-muted-foreground line-clamp-1">
                          {blog.description}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary-soft flex items-center justify-center">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm font-medium text-foreground/80">{blog.author}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        {blog.published_at
                          ? new Date(blog.published_at).toLocaleDateString('vi-VN')
                          : 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1 rounded-md text-xs font-semibold ${ blog.is_published ? 'bg-green-500/15 text-primary border border-primary/30 shadow-sm' : 'bg-orange-500/15 text-orange-400 border border-orange-500/30 shadow-sm' }`}
                      >
                        {blog.is_published ? (
                          <>
                            <Eye className="w-3 h-3" />
                            Đã xuất bản
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" />
                            Bản nháp
                          </>
                        )}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/blogs/${blog.slug}`}
                          target="_blank"
                          className="flex items-center gap-1.5 px-3 py-2 bg-blue-500/15 hover:bg-blue-500/15 text-blue-400 rounded-lg transition-colors font-semibold text-sm"
                          title="Xem bài viết"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Xem</span>
                        </Link>
                        <button
                          onClick={() => alert('Edit functionality coming soon!')}
                          className="flex items-center gap-1.5 px-3 py-2 bg-muted hover:bg-muted text-foreground/80 rounded-lg transition-colors font-semibold text-sm"
                          title="Chỉnh sửa"
                        >
                          <Edit className="w-4 h-4" />
                          <span>Sửa</span>
                        </button>
                        <button
                          onClick={() => setBlogToDelete(blog)}
                          className="flex items-center gap-1.5 px-3 py-2 bg-red-500/15 hover:bg-red-500/15 text-red-400 rounded-lg transition-colors font-semibold text-sm"
                          title="Xóa"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Xóa</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Results Summary */}
      {filteredBlogs.length > 0 && (
        <div className="text-center text-sm font-medium text-muted-foreground">
          Hiển thị {filteredBlogs.length} / {blogs.length} bài viết
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {blogToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-card rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center mb-4">
                <Trash2 className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Xác nhận xóa bài viết</h3>
              <p className="text-muted-foreground mb-1">
                Bạn có chắc chắn muốn xóa bài viết{' '}
                <span className="font-semibold text-foreground">
                  &quot;{blogToDelete.title}&quot;
                </span>
                ?
              </p>
              <p className="text-red-500 text-sm font-medium">
                Hành động này không thể hoàn tác và bài viết sẽ bị xóa vĩnh viễn khỏi hệ thống.
              </p>
            </div>
            <div className="px-6 py-4 bg-muted/60 border-t border-border flex items-center justify-end gap-3">
              <button
                onClick={() => setBlogToDelete(null)}
                disabled={isDeleting}
                className="px-4 py-2.5 text-foreground/80 font-semibold hover:bg-muted rounded-xl transition-colors disabled:opacity-50"
              >
                Hủy bỏ
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex items-center gap-2 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-colors shadow-sm disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Đang xóa...
                  </>
                ) : (
                  'Xác nhận xóa'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
