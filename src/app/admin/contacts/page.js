'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import {
  Mail,
  Search,
  Filter,
  Check,
  X,
  Reply,
  Trash2,
  Clock,
  User,
  Phone,
  MessageSquare,
  Calendar,
  Eye,
  Download,
  RefreshCw,
} from 'lucide-react';

export default function ContactMessagesPage() {
  const supabase = createClient();
  const [messages, setMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const fetchMessages = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching messages:', error);
        setMessages([]);
      } else {
        // Transform data to match expected format
        const transformedMessages = data.map(contact => ({
          id: contact.id,
          name: contact.name,
          email: contact.email,
          phone: contact.phone || 'Không có',
          subject: contact.service || 'Liên hệ chung',
          message: contact.message,
          status: contact.status === 'new' ? 'unread' : contact.status,
          createdAt: contact.created_at,
        }));
        setMessages(transformedMessages);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const filteredMessages = messages.filter(msg => {
    const matchesSearch =
      msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'all' || msg.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: messages.length,
    unread: messages.filter(m => m.status === 'unread').length,
    read: messages.filter(m => m.status === 'read').length,
    replied: messages.filter(m => m.status === 'replied').length,
  };

  const getStatusColor = status => {
    switch (status) {
      case 'unread':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'read':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'replied':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getStatusText = status => {
    switch (status) {
      case 'unread':
        return 'Chưa đọc';
      case 'read':
        return 'Đã đọc';
      case 'replied':
        return 'Đã trả lời';
      default:
        return status;
    }
  };

  const handleClearAllMessages = async () => {
    if (messages.length === 0) {
      alert('Không có tin nhắn nào để xóa!');
      return;
    }

    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn xóa TẤT CẢ ${messages.length} tin nhắn không? Hành động này không thể hoàn tác!`
    );

    if (confirmed) {
      setLoading(true);
      try {
        // Get all message IDs
        const messageIds = messages.map(m => m.id);

        // Call API to delete messages (uses service role key to bypass RLS)
        const response = await fetch('/api/contacts', {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ids: messageIds }),
        });

        const result = await response.json();

        if (!response.ok || result.error) {
          console.error('Error deleting messages:', result.error);
          alert(`Có lỗi xảy ra khi xóa tin nhắn!\n\nChi tiết: ${result.error}`);
        } else {
          setMessages([]);

          // Trigger event to update badge in sidebar
          window.dispatchEvent(new Event('contactsUpdated'));

          alert('Đã xóa tất cả tin nhắn thành công!');
        }
      } catch (error) {
        console.error('Error:', error);
        alert(`Có lỗi xảy ra!\n\nChi tiết: ${error.message || error}`);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleRefresh = () => {
    setLoading(true);
    fetchMessages();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Contact Messages</h1>
          <p className="text-slate-400">Quản lý tin nhắn từ khách hàng</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 hover:border-blue-500/40 text-blue-400 hover:text-blue-300 font-medium rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={handleClearAllMessages}
            className="flex items-center gap-2 px-6 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 font-medium rounded-xl transition-all duration-300"
          >
            <Trash2 className="w-5 h-5" />
            Clear All
          </button>
          <button
            onClick={() => alert('Export functionality coming soon!')}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-medium rounded-xl transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Tổng tin nhắn</p>
              <p className="text-3xl font-bold text-white">{stats.total}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-500/10">
              <Mail className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Chưa đọc</p>
              <p className="text-3xl font-bold text-white">{stats.unread}</p>
            </div>
            <div className="p-3 rounded-xl bg-yellow-500/10">
              <MessageSquare className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Đã đọc</p>
              <p className="text-3xl font-bold text-white">{stats.read}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-500/10">
              <Eye className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Đã trả lời</p>
              <p className="text-3xl font-bold text-white">{stats.replied}</p>
            </div>
            <div className="p-3 rounded-xl bg-green-500/10">
              <Check className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm theo tên, email, chủ đề..."
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
            >
              <option value="all">Tất cả</option>
              <option value="unread">Chưa đọc</option>
              <option value="read">Đã đọc</option>
              <option value="replied">Đã trả lời</option>
            </select>
          </div>
        </div>
      </div>

      {/* Messages List */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Mail className="w-16 h-16 text-slate-600 mb-4" />
            <p className="text-slate-400">
              {searchQuery || filterStatus !== 'all'
                ? 'Không tìm thấy tin nhắn nào'
                : 'Chưa có tin nhắn nào'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {filteredMessages.map(message => (
              <div
                key={message.id}
                className="p-6 hover:bg-white/5 transition-colors cursor-pointer"
                onClick={() => setSelectedMessage(message)}
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="font-semibold text-white mb-1">{message.name}</h3>
                        <p className="text-sm text-slate-400">{message.email}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(message.status)}`}
                      >
                        {getStatusText(message.status)}
                      </span>
                    </div>

                    <h4 className="font-medium text-white mb-2">{message.subject}</h4>
                    <p className="text-sm text-slate-300 line-clamp-2 mb-3">{message.message}</p>

                    <div className="flex items-center gap-6 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4" />
                        {message.phone}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {new Date(message.createdAt).toLocaleString('vi-VN')}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        alert('Reply functionality coming soon!');
                      }}
                      className="p-2 hover:bg-blue-500/10 rounded-lg transition-colors group"
                      title="Trả lời"
                    >
                      <Reply className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
                    </button>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        if (confirm('Bạn có chắc chắn muốn xóa tin nhắn này?')) {
                          alert('Delete functionality coming soon!');
                        }
                      }}
                      className="p-2 hover:bg-red-500/10 rounded-lg transition-colors group"
                      title="Xóa"
                    >
                      <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Results Summary */}
      {filteredMessages.length > 0 && (
        <div className="text-center text-sm text-slate-400">
          Hiển thị {filteredMessages.length} / {messages.length} tin nhắn
        </div>
      )}
    </div>
  );
}
