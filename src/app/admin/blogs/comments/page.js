'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import {
  MessageCircle,
  Check,
  X,
  Trash2,
  Eye,
  EyeOff,
  Search,
  Filter,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function CommentsManagementPage() {
  const supabase = createClient();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending'); // 'all', 'approved', 'pending'
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [userRole, setUserRole] = useState('employee');

  useEffect(() => {
    const fetchRole = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user) {
        const { data } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .single();
        if (data) {
          setUserRole(data.role);
        }
      }
    };
    fetchRole();
  }, [supabase]);

  // Fetch comments when filter changes
  useEffect(() => {
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const fetchComments = async (isManualRefresh = false) => {
    try {
      console.log('🔍 Fetching comments with filter:', filter);
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      // Use Supabase client (RLS policy allows authenticated users to read all)
      let query = supabase
        .from('blog_comments')
        .select('*')
        .order('created_at', { ascending: false });

      if (filter === 'approved') {
        query = query.eq('is_approved', true);
      } else if (filter === 'pending') {
        query = query.eq('is_approved', false);
      }

      const { data, error } = await query;

      if (error) {
        console.error('❌ Supabase error:', error);
        throw error;
      }

      console.log('✅ Fetched comments:', data?.length || 0);
      setComments(data || []);
    } catch (error) {
      console.error('❌ Error fetching comments:', error);
      alert('Lỗi khi tải bình luận: ' + error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Manual refresh function
  const handleManualRefresh = () => {
    fetchComments(true);
  };

  const handleApprove = async commentId => {
    try {
      console.log('Approving comment:', commentId);

      const { error } = await supabase
        .from('blog_comments')
        .update({ is_approved: true })
        .eq('id', commentId);

      if (error) {
        console.error('Error approving comment:', error);
        alert('Lỗi khi duyệt: ' + error.message);
        return;
      }

      console.log('✅ Comment approved successfully');

      // Trigger event FIRST to update badge immediately
      window.dispatchEvent(new CustomEvent('comment-approved'));

      // Then refresh list
      await fetchComments(true);
    } catch (error) {
      console.error('Error approving comment:', error);
      alert('Lỗi khi duyệt bình luận: ' + error.message);
    }
  };

  const handleReject = async commentId => {
    try {
      console.log('Rejecting comment:', commentId);

      const { error } = await supabase
        .from('blog_comments')
        .update({ is_approved: false })
        .eq('id', commentId);

      if (error) {
        console.error('Error rejecting comment:', error);
        alert('Lỗi khi từ chối: ' + error.message);
        return;
      }

      console.log('✅ Comment rejected successfully');

      // Trigger event FIRST to update badge immediately
      window.dispatchEvent(new CustomEvent('comment-rejected'));

      // Then refresh list
      await fetchComments(true);
    } catch (error) {
      console.error('Error rejecting comment:', error);
      alert('Lỗi khi từ chối bình luận: ' + error.message);
    }
  };

  const handleDelete = async (commentId, comment) => {
    const confirmMsg = comment.is_approved
      ? `⚠️ Xóa bình luận đã duyệt?\n\nTừ: ${comment.author_name}\nNội dung: "${comment.content.substring(0, 50)}..."\n\nHành động này không thể hoàn tác!`
      : `Xóa bình luận chờ duyệt?\n\nTừ: ${comment.author_name}\nNội dung: "${comment.content.substring(0, 50)}..."`;

    if (!confirm(confirmMsg)) return;

    try {
      console.log('Deleting comment:', commentId);

      const { error } = await supabase.from('blog_comments').delete().eq('id', commentId);

      if (error) {
        console.error('Error deleting comment:', error);
        alert('Lỗi khi xóa: ' + error.message);
        return;
      }

      console.log('✅ Comment deleted successfully');

      // Trigger event FIRST to update badge immediately
      window.dispatchEvent(new CustomEvent('comment-deleted'));

      // Then refresh list
      await fetchComments(true);
    } catch (error) {
      console.error('Error deleting comment:', error);
      alert('Lỗi khi xóa bình luận: ' + error.message);
    }
  };

  const filteredComments = comments.filter(
    comment =>
      comment.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comment.author_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comment.blog_slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    all: comments.length,
    approved: comments.filter(c => c.is_approved).length,
    pending: comments.filter(c => !c.is_approved).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Quản lý bình luận</h1>
        <p className="text-slate-400">Duyệt và quản lý bình luận từ người đọc</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <p className="text-sm text-slate-400 mb-1">Tổng bình luận</p>
          <p className="text-3xl font-bold text-white">{stats.all}</p>
        </div>
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <p className="text-sm text-slate-400 mb-1">Đã duyệt</p>
          <p className="text-3xl font-bold text-green-400">{stats.approved}</p>
        </div>
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <p className="text-sm text-slate-400 mb-1">Chờ duyệt</p>
          <p className="text-3xl font-bold text-orange-400">{stats.pending}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Tất cả ({stats.all})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'pending'
                  ? 'bg-orange-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Chờ duyệt ({stats.pending})
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'approved'
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Đã duyệt ({stats.approved})
            </button>

            {/* Manual Refresh Button */}
            <button
              onClick={handleManualRefresh}
              disabled={refreshing}
              className="px-4 py-2 rounded-lg font-medium transition-all bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              title="Làm mới"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Đang tải...' : 'Làm mới'}
            </button>
          </div>

          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm bình luận..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full sm:w-80 pl-10 pr-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="w-8 h-8 text-blue-400 animate-spin mx-auto" />
            <p className="mt-4 text-slate-400">Đang tải...</p>
          </div>
        ) : filteredComments.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400">Không có bình luận nào</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredComments.map(comment => (
              <div
                key={comment.id}
                className={`p-6 rounded-xl border ${
                  comment.is_approved
                    ? 'bg-green-900/10 border-green-700/30'
                    : 'bg-orange-900/10 border-orange-700/30'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                      {comment.author_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{comment.author_name}</p>
                      <p className="text-xs text-slate-400">{comment.author_email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {comment.is_approved ? (
                      <span className="flex items-center gap-1 px-3 py-1 bg-green-600/20 text-green-400 rounded-lg text-sm font-medium">
                        <Eye className="w-4 h-4" />
                        Đã duyệt
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 px-3 py-1 bg-orange-600/20 text-orange-400 rounded-lg text-sm font-medium">
                        <EyeOff className="w-4 h-4" />
                        Chờ duyệt
                      </span>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-slate-300 whitespace-pre-wrap">{comment.content}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">
                    <span>Bài viết: </span>
                    <a
                      href={`/blogs/${comment.blog_slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline"
                    >
                      {comment.blog_slug}
                    </a>
                    <span className="mx-2">•</span>
                    <span>{format(new Date(comment.created_at), 'PPp', { locale: vi })}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {!comment.is_approved && (
                      <button
                        onClick={() => handleApprove(comment.id)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        Duyệt
                      </button>
                    )}
                    {comment.is_approved && (
                      <button
                        onClick={() => handleReject(comment.id)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Ẩn
                      </button>
                    )}
                    {userRole === 'admin' && (
                      <button
                        onClick={() => handleDelete(comment.id, comment)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-sm font-medium transition-colors"
                        title={
                          comment.is_approved
                            ? 'Xóa vĩnh viễn bình luận đã duyệt'
                            : 'Xóa bình luận chờ duyệt'
                        }
                      >
                        <Trash2 className="w-4 h-4" />
                        Xóa
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
