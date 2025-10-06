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
import { allBlogs } from '.contentlayer/generated';

export default function BlogsManagementPage() {
  const supabase = createClient();
  const [blogs, setBlogs] = useState(allBlogs);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(false);

  // Filter blogs based on search and status
  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      filterStatus === 'all' ||
      (filterStatus === 'published' && blog.isPublished) ||
      (filterStatus === 'draft' && !blog.isPublished);

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: blogs.length,
    published: blogs.filter(b => b.isPublished).length,
    draft: blogs.filter(b => !b.isPublished).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Blog Posts</h1>
          <p className="text-slate-400">Quản lý tất cả bài viết blog</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/blogs/analytics"
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-300"
          >
            <BarChart3 className="w-4 h-4" />
            Analytics
          </Link>
          <Link
            href="/admin/blogs/comments"
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl border border-slate-700 hover:border-slate-600 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4" />
            Comments
          </Link>
          <Link
            href="/admin/blogs/new"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            <Plus className="w-5 h-5" />
            Tạo bài viết mới
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Tổng bài viết</p>
              <p className="text-3xl font-bold text-white">{stats.total}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-500/10">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Đã xuất bản</p>
              <p className="text-3xl font-bold text-white">{stats.published}</p>
            </div>
            <div className="p-3 rounded-xl bg-green-500/10">
              <Eye className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Bản nháp</p>
              <p className="text-3xl font-bold text-white">{stats.draft}</p>
            </div>
            <div className="p-3 rounded-xl bg-orange-500/10">
              <EyeOff className="w-6 h-6 text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm bài viết..."
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
            />
          </div>

          {/* Filter */}
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
            >
              <option value="all">Tất cả</option>
              <option value="published">Đã xuất bản</option>
              <option value="draft">Bản nháp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Blog List */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">
                  Tiêu đề
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">
                  Tác giả
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">
                  Ngày tạo
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">
                  Trạng thái
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-300">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <FileText className="w-12 h-12 text-slate-600" />
                      <p className="text-slate-400">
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
                    key={blog._id}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-white mb-1">{blog.title}</p>
                        <p className="text-sm text-slate-400 line-clamp-1">{blog.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm text-slate-300">{blog.author}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Calendar className="w-4 h-4" />
                        {new Date(blog.publishedAt).toLocaleDateString('vi-VN')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                          blog.isPublished
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                        }`}
                      >
                        {blog.isPublished ? (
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
                          href={`/blogs/${blog._raw.flattenedPath}`}
                          target="_blank"
                          className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors group"
                          title="Xem bài viết"
                        >
                          <Eye className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
                        </Link>
                        <button
                          onClick={() => alert('Edit functionality coming soon!')}
                          className="p-2 hover:bg-green-500/10 rounded-lg transition-colors group"
                          title="Chỉnh sửa"
                        >
                          <Edit className="w-4 h-4 text-slate-400 group-hover:text-green-400" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Bạn có chắc chắn muốn xóa bài viết này không?')) {
                              alert('Delete functionality coming soon!');
                            }
                          }}
                          className="p-2 hover:bg-red-500/10 rounded-lg transition-colors group"
                          title="Xóa"
                        >
                          <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-400" />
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
        <div className="text-center text-sm text-slate-400">
          Hiển thị {filteredBlogs.length} / {blogs.length} bài viết
        </div>
      )}
    </div>
  );
}
