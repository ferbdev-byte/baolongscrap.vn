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

    const channel = supabase
      .channel('contacts_realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contacts' }, () => {
        fetchMessages();
        // Cập nhật số đếm badge trên sidebar
        window.dispatchEvent(new Event('contactsUpdated'));
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchMessages, supabase]);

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
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'read':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'replied':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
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

  const handleDeleteMessage = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Bạn có chắc chắn muốn xóa tin nhắn này?')) return;

    try {
      const response = await fetch('/api/contacts', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids: [id] }),
      });

      if (!response.ok) {
        alert('Có lỗi xảy ra khi xóa tin nhắn!');
      } else {
        // Cập nhật local state ngay lập tức để UI phản hồi nhanh
        setMessages(prev => prev.filter(msg => msg.id !== id));
        window.dispatchEvent(new Event('contactsUpdated'));
      }
    } catch (error) {
      console.error('Error deleting message:', error);
      alert('Có lỗi xảy ra!');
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
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
            Contact Messages
          </h1>
          <p className="text-slate-500 font-medium">Quản lý tin nhắn từ khách hàng</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 hover:border-blue-300 text-blue-700 hover:text-blue-800 font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          {userRole === 'admin' && (
            <button
              onClick={handleClearAllMessages}
              className="flex items-center gap-2 px-6 py-3 bg-red-50 hover:bg-red-100 border border-red-200 hover:border-red-300 text-red-700 hover:text-red-800 font-bold rounded-xl transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              Clear All
            </button>
          )}
          <button
            onClick={() => alert('Export functionality coming soon!')}
            className="flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold rounded-xl transition-colors shadow-sm"
          >
            <Download className="w-5 h-5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-500 mb-1">Tổng tin nhắn</p>
              <p className="text-3xl font-black text-slate-900 tracking-tight">{stats.total}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-50">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-500 mb-1">Chưa đọc</p>
              <p className="text-3xl font-black text-slate-900 tracking-tight">{stats.unread}</p>
            </div>
            <div className="p-3 rounded-xl bg-yellow-50">
              <MessageSquare className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-500 mb-1">Đã đọc</p>
              <p className="text-3xl font-black text-slate-900 tracking-tight">{stats.read}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-50">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-500 mb-1">Đã trả lời</p>
              <p className="text-3xl font-black text-slate-900 tracking-tight">{stats.replied}</p>
            </div>
            <div className="p-3 rounded-xl bg-green-50">
              <Check className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm theo tên, email, chủ đề..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-eco-500/50 focus:border-eco-500/50 transition-all font-medium"
            />
          </div>

          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-bold focus:outline-none focus:ring-2 focus:ring-eco-500/50 focus:border-eco-500/50 transition-all cursor-pointer"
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
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-12 h-12 border-4 border-eco-200 border-t-eco-600 rounded-full animate-spin"></div>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Mail className="w-16 h-16 text-slate-300 mb-4" />
            <p className="text-slate-500 font-medium">
              {searchQuery || filterStatus !== 'all'
                ? 'Không tìm thấy tin nhắn nào'
                : 'Chưa có tin nhắn nào'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredMessages.map(message => (
              <div
                key={message.id}
                className="p-6 hover:bg-slate-50 transition-colors cursor-pointer"
                onClick={() => setSelectedMessage(message)}
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-eco-100 flex items-center justify-center">
                      <User className="w-6 h-6 text-eco-600" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 mb-1">{message.name}</h3>
                        <p className="text-sm font-medium text-slate-500">{message.email}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(message.status)}`}
                      >
                        {getStatusText(message.status)}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-700 mb-2">{message.subject}</h4>
                    <p className="text-sm font-medium text-slate-600 line-clamp-2 mb-3">
                      {message.message}
                    </p>

                    <div className="flex items-center gap-6 text-xs font-bold text-slate-400">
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
                      className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                      title="Trả lời"
                    >
                      <Reply className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                    </button>
                    {userRole === 'admin' && (
                      <button
                        onClick={e => handleDeleteMessage(message.id, e)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-600" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Results Summary */}
      {filteredMessages.length > 0 && (
        <div className="text-center text-sm font-medium text-slate-500">
          Hiển thị {filteredMessages.length} / {messages.length} tin nhắn
        </div>
      )}
    </div>
  );
}
