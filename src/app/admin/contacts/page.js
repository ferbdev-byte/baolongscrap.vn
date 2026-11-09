'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/src/lib/supabase/client';
import toast from 'react-hot-toast';
import {
  Mail,
  Search,
  Check,
  X,
  Trash2,
  Clock,
  User,
  Phone,
  MessageSquare,
  Calendar,
  RefreshCw,
  GripVertical,
  AlertTriangle,
} from 'lucide-react';

// DND Kit cho kéo thả
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const COLUMNS = [
  { id: 'new', title: 'Khách Mới', color: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
  {
    id: 'negotiating',
    title: 'Đang Báo Giá',
    color: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  },
  { id: 'won', title: 'Đã Chốt (Chờ bốc)', color: 'bg-primary-soft text-primary border-primary/30' },
  { id: 'lost', title: 'Hủy/Thất bại', color: 'bg-muted text-foreground/80 border-border' },
];

function SortableItem({ item, onUpdateStatus, onDelete, userRole }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-card border rounded-xl p-4 mb-3 shadow-sm relative group cursor-default ${isDragging ? 'shadow-lg border-primary scale-105 z-50' : 'border-border hover:border-primary'} `}
    >
      <div
        {...attributes}
        {...listeners}
        className="absolute top-2 right-2 text-slate-300 hover:text-muted-foreground cursor-grab active:cursor-grabbing p-1"
      >
        <GripVertical className="w-4 h-4" />
      </div>

      <div className="pr-6">
        <h3 className="font-bold text-foreground text-sm mb-1">{item.name}</h3>
        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground mb-2">
          <Phone className="w-3 h-3" /> {item.phone || 'Không có SĐT'}
        </div>

        {item.subject === 'Yêu cầu báo giá VIP' ? (
          <div className="bg-yellow-500/15 border border-yellow-500/30 rounded p-2 mb-2 text-xs">
            <span className="font-bold text-yellow-400 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Báo giá VIP
            </span>
            <p className="text-yellow-400 mt-1 line-clamp-2">{item.message}</p>
          </div>
        ) : (
          <div className="bg-muted/60 border border-border rounded p-2 mb-2 text-xs">
            <span className="font-bold text-muted-foreground">{item.subject}</span>
            <p className="text-muted-foreground mt-1 line-clamp-2">{item.message}</p>
          </div>
        )}

        <div className="flex justify-between items-center mt-3 pt-3 border-t border-border">
          <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" /> {new Date(item.createdAt).toLocaleDateString('vi-VN')}
          </span>
          {userRole === 'admin' && (
            <button
              onClick={() => onDelete(item.id)}
              className="text-muted-foreground hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Nút Tạo mã tra cứu nếu đã chốt */}
        {item.status === 'won' && !item.tracking_code && (
          <button
            onClick={() =>
              onUpdateStatus(item.id, 'won', `BL-${Math.floor(Math.random() * 10000)}`)
            }
            className="w-full mt-2 bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold py-1.5 rounded"
          >
            Tạo Mã Tracking
          </button>
        )}
        {item.tracking_code && (
          <div className="w-full mt-2 bg-slate-800 text-green-400 text-xs font-mono py-1.5 rounded text-center border border-slate-700 shadow-inner">
            MÃ: {item.tracking_code}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ContactsCRMPage() {
  const supabase = createClient();
  const [messages, setMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState('employee');

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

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
        if (data) setUserRole(data.role);
      }
    };
    fetchRole();
  }, [supabase]);

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        // Map old statuses to new CRM statuses just in case
        const mapped = data.map(contact => {
          let st = contact.status;
          if (st === 'unread') st = 'new';
          if (st === 'read') st = 'negotiating';
          if (st === 'replied') st = 'won';
          // Statuses written by the Telegram bot
          if (st === 'contacted') st = 'negotiating';
          if (st === 'rejected') st = 'lost';

          return {
            id: contact.id,
            name: contact.name,
            email: contact.email,
            phone: contact.phone,
            subject: contact.service || 'Liên hệ chung',
            message: contact.message,
            status: st || 'new',
            tracking_code: contact.tracking_code,
            createdAt: contact.created_at,
          };
        });
        setMessages(mapped);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const updateMessageStatus = async (id, newStatus, newTrackingCode = null) => {
    try {
      const payload = { id, status: newStatus };
      if (newTrackingCode) payload.tracking_code = newTrackingCode;

      const res = await fetch('/api/contacts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setMessages(prev =>
          prev.map(m =>
            m.id === id
              ? { ...m, status: newStatus, tracking_code: newTrackingCode || m.tracking_code }
              : m
          )
        );
      } else {
        const { error } = await res.json().catch(() => ({}));
        toast.error(
          res.status === 403
            ? 'Bạn không có quyền cập nhật trạng thái lead này.'
            : error || 'Không lưu được trạng thái. Vui lòng thử lại.'
        );
      }
    } catch (error) {
      console.error(error);
      toast.error('Mất kết nối, trạng thái chưa được lưu.');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Xóa lead này?')) return;
    try {
      const res = await fetch('/api/contacts', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: [id] }),
      });
      if (res.ok) {
        setMessages(prev => prev.filter(m => m.id !== id));
      } else {
        toast.error(res.status === 403 ? 'Bạn không có quyền xóa lead.' : 'Xóa lead thất bại.');
      }
    } catch (error) {
      console.error(error);
      toast.error('Mất kết nối, chưa xóa được lead.');
    }
  };

  const handleDragEnd = event => {
    const { active, over } = event;
    if (!over) return;

    // active.id là id của contact
    // over.id có thể là id của một contact khác HOẶC id của column (như 'new', 'won')

    const contactId = active.id;
    let newStatus = over.id;

    // Nếu over lên một item khác, lấy status của item đó
    const overItem = messages.find(m => m.id === over.id);
    if (overItem) {
      newStatus = overItem.status;
    }

    // Nếu status thực sự thay đổi
    const activeItem = messages.find(m => m.id === contactId);
    if (
      activeItem &&
      activeItem.status !== newStatus &&
      COLUMNS.map(c => c.id).includes(newStatus)
    ) {
      updateMessageStatus(contactId, newStatus);
    }
  };

  const filteredMessages = messages.filter(
    msg =>
      msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (msg.phone && msg.phone.includes(searchQuery))
  );

  return (
    <div className="space-y-6 h-[calc(100vh-100px)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-black text-foreground tracking-tight mb-2">Scrap CRM</h1>
          <p className="text-muted-foreground font-medium">
            Quản lý phễu khách hàng bán phế liệu (Kéo thả để chuyển trạng thái)
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Tìm tên, SĐT..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <button
            onClick={fetchMessages}
            className="p-2 bg-card border border-border text-muted-foreground rounded-lg hover:bg-muted/60"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="flex h-full gap-6 min-w-[1000px]">
            {COLUMNS.map(col => {
              const colMessages = filteredMessages.filter(m => m.status === col.id);

              return (
                <div
                  key={col.id}
                  className="flex-1 flex flex-col bg-muted/60 rounded-2xl border border-border overflow-hidden"
                >
                  <div
                    className={`p-4 border-b border-border ${col.color.split(' ')[0]} bg-opacity-20`}
                  >
                    <div className="flex justify-between items-center">
                      <h2 className="font-bold text-foreground">{col.title}</h2>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${col.color}`}>
                        {colMessages.length}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 p-3 overflow-y-auto">
                    <SortableContext
                      items={colMessages.map(m => m.id)}
                      strategy={verticalListSortingStrategy}
                      id={col.id}
                    >
                      <div className="min-h-[200px]" id={col.id}>
                        {colMessages.map(item => (
                          <SortableItem
                            key={item.id}
                            item={item}
                            onUpdateStatus={updateMessageStatus}
                            onDelete={handleDelete}
                            userRole={userRole}
                          />
                        ))}
                      </div>
                    </SortableContext>
                  </div>
                </div>
              );
            })}
          </div>
        </DndContext>
      </div>
    </div>
  );
}
