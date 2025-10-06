'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Send, Heart, Reply, AlertCircle, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

/**
 * CommentSection Component
 * Full-featured comment system with nested replies
 */
export default function CommentSection({ slug }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    author_name: '',
    author_email: '',
    content: '',
  });

  // Load saved user info from localStorage
  useEffect(() => {
    const savedName = localStorage.getItem('blog_comment_name');
    const savedEmail = localStorage.getItem('blog_comment_email');
    if (savedName) setFormData(prev => ({ ...prev, author_name: savedName }));
    if (savedEmail) setFormData(prev => ({ ...prev, author_email: savedEmail }));
  }, []);

  // Fetch comments
  useEffect(() => {
    if (!slug) return;
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/blogs/${slug}/comments`);
      const data = await response.json();
      if (data.success) {
        setComments(data.comments);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!formData.content.trim() || !formData.author_name.trim() || !formData.author_email.trim()) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`/api/blogs/${slug}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          parent_id: replyTo?.id || null,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Save user info to localStorage
        localStorage.setItem('blog_comment_name', formData.author_name);
        localStorage.setItem('blog_comment_email', formData.author_email);

        // Reset form
        setFormData(prev => ({
          ...prev,
          content: '',
        }));
        setReplyTo(null);

        // Show success message
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);

        // Refresh comments
        fetchComments();

        // Dispatch event to update admin badge immediately
        window.dispatchEvent(new CustomEvent('comment-submitted'));
      }
    } catch (error) {
      console.error('Error submitting comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-12 px-5 md:px-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <MessageCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Bình luận ({comments.length})
          </h2>
        </div>

        {/* Success message */}
        {showSuccess && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded-xl flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-green-800 dark:text-green-200 font-medium">
                Bình luận của bạn đã được gửi!
              </p>
              <p className="text-green-700 dark:text-green-300 text-sm mt-1">
                Bình luận sẽ hiển thị sau khi được kiểm duyệt.
              </p>
            </div>
          </div>
        )}

        {/* Comment form */}
        <div className="mb-12">
          <form onSubmit={handleSubmit} className="space-y-4">
            {replyTo && (
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-between">
                <span className="text-sm text-blue-700 dark:text-blue-300">
                  Đang trả lời <strong>{replyTo.author_name}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setReplyTo(null)}
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 text-sm font-medium"
                >
                  Hủy
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Tên của bạn *"
                value={formData.author_name}
                onChange={e => setFormData({ ...formData, author_name: e.target.value })}
                required
                className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Email của bạn *"
                value={formData.author_email}
                onChange={e => setFormData({ ...formData, author_email: e.target.value })}
                required
                className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <textarea
              placeholder="Viết bình luận của bạn... *"
              value={formData.content}
              onChange={e => setFormData({ ...formData, content: e.target.value })}
              required
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />

            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Bình luận cần được duyệt trước khi hiển thị
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Đang gửi...' : 'Gửi bình luận'}
              </button>
            </div>
          </form>
        </div>

        {/* Comments list */}
        <div className="space-y-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-slate-600 dark:text-slate-400">Đang tải bình luận...</p>
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <MessageCircle className="w-12 h-12 text-slate-400 dark:text-slate-600 mx-auto mb-3" />
              <p className="text-slate-600 dark:text-slate-400">
                Chưa có bình luận nào. Hãy là người đầu tiên bình luận!
              </p>
            </div>
          ) : (
            comments.map(comment => (
              <CommentItem key={comment.id} comment={comment} onReply={setReplyTo} slug={slug} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * CommentItem Component
 * Individual comment with replies
 */
function CommentItem({ comment, onReply, slug, isReply = false }) {
  const [likes, setLikes] = useState(comment.likes_count || 0);
  const [isLiked, setIsLiked] = useState(false);
  const [sessionId, setSessionId] = useState('');

  useEffect(() => {
    // Get session ID
    let sid = localStorage.getItem('blog_session_id');
    if (!sid) {
      sid = `session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      localStorage.setItem('blog_session_id', sid);
    }
    setSessionId(sid);

    // Check if already liked
    fetch(`/api/blogs/${slug}/comments/${comment.id}/like?sessionId=${sid}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setIsLiked(data.is_liked);
          setLikes(data.likes_count);
        }
      })
      .catch(console.error);
  }, [comment.id, slug]);

  const handleLike = async () => {
    if (!sessionId) return;

    const previousLiked = isLiked;
    const previousLikes = likes;

    // Optimistic update
    setIsLiked(!isLiked);
    setLikes(prev => (isLiked ? prev - 1 : prev + 1));

    try {
      const response = await fetch(`/api/blogs/${slug}/comments/${comment.id}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });

      const data = await response.json();
      if (data.success) {
        setLikes(data.likes_count);
        setIsLiked(data.liked);
      } else {
        setIsLiked(previousLiked);
        setLikes(previousLikes);
      }
    } catch (error) {
      console.error('Error liking comment:', error);
      setIsLiked(previousLiked);
      setLikes(previousLikes);
    }
  };

  return (
    <div
      className={`${isReply ? 'ml-8 border-l-2 border-slate-200 dark:border-slate-700 pl-4' : ''}`}
    >
      <div className="bg-white dark:bg-slate-800/50 rounded-xl p-6 shadow-sm">
        {/* Author info */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
              {comment.author_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                {comment.author_name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {format(new Date(comment.created_at), 'PPp', { locale: vi })}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <p className="text-slate-700 dark:text-slate-300 mb-4 whitespace-pre-wrap">
          {comment.content}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleLike}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
              ${
                isLiked
                  ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600'
              }
            `}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            {likes > 0 && <span>{likes}</span>}
          </button>

          <button
            onClick={() => onReply(comment)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            <Reply className="w-4 h-4" />
            Trả lời
          </button>
        </div>
      </div>

      {/* Nested replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4 space-y-4">
          {comment.replies.map(reply => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onReply={onReply}
              slug={slug}
              isReply={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
