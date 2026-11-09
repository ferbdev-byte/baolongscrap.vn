'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Search,
  Plus,
  RefreshCw,
  Video,
  FileText,
  Trash2,
  CheckCircle,
  Clock,
  PlayCircle,
  FileCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TrackingAdminPage() {
  const [trackings, setTrackings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    tracking_code: '',
    client_name: '',
    service_type: 'Tiêu hủy giấy',
    status: 'received',
    video_url: '',
    certificate_url: '',
  });

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'BL-';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData(prev => ({ ...prev, tracking_code: code }));
  };

  const fetchTrackings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/tracking/admin');
      if (res.ok) {
        const data = await res.json();
        setTrackings(data);
      }
    } catch (error) {
      console.error('Lỗi khi fetch data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTrackings();
  }, [fetchTrackings]);

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update
        const res = await fetch(`/api/tracking/${editingId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          fetchTrackings();
          setIsModalOpen(false);
        }
      } else {
        // Create
        const res = await fetch('/api/tracking', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          fetchTrackings();
          setIsModalOpen(false);
        } else {
          const err = await res.json();
          alert(err.error || 'Lỗi tạo mã');
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async id => {
    if (!confirm('Bạn có chắc chắn muốn xóa mã tracking này?')) return;
    try {
      const res = await fetch(`/api/tracking/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchTrackings();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const openEditModal = tracking => {
    setEditingId(tracking.id);
    setFormData({
      tracking_code: tracking.tracking_code,
      client_name: tracking.client_name,
      service_type: tracking.service_type,
      status: tracking.status,
      video_url: tracking.video_url || '',
      certificate_url: tracking.certificate_url || '',
    });
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setFormData({
      tracking_code: '',
      client_name: '',
      service_type: 'Tiêu hủy giấy',
      status: 'received',
      video_url: '',
      certificate_url: '',
    });
    generateCode();
    setIsModalOpen(true);
  };

  const statusMap = {
    received: { label: 'Đã tiếp nhận', color: 'bg-muted text-foreground/80' },
    processing: { label: 'Đang xử lý', color: 'bg-blue-500/15 text-blue-400' },
    destroyed: { label: 'Đã tiêu hủy', color: 'bg-orange-500/15 text-orange-400' },
    completed: { label: 'Hoàn tất (Có GCN)', color: 'bg-primary-soft text-primary' },
  };

  const filteredTrackings = trackings.filter(
    t =>
      t.tracking_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.client_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mã Tra cứu (B2B Portal)</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Quản lý mã tracking, cập nhật trạng thái tiêu hủy cho Khách hàng.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchTrackings}
            className="p-2 text-muted-foreground hover:text-primary bg-card border border-border rounded-lg shadow-sm transition-colors"
            title="Làm mới"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary-hover transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            Tạo Mã Tracking
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm theo mã hoặc tên khách hàng..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-muted/60 border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-ring outline-none transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-muted/60 text-muted-foreground border-b border-border">
              <tr>
                <th className="px-6 py-4 font-medium">Mã Tracking</th>
                <th className="px-6 py-4 font-medium">Khách hàng / Dịch vụ</th>
                <th className="px-6 py-4 font-medium">Trạng thái</th>
                <th className="px-6 py-4 font-medium text-center">Tài nguyên</th>
                <th className="px-6 py-4 font-medium text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-muted-foreground">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : filteredTrackings.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-muted-foreground">
                    Chưa có mã tracking nào.
                  </td>
                </tr>
              ) : (
                filteredTrackings.map(t => (
                  <tr key={t.id} className="hover:bg-muted/60 transition-colors group">
                    <td className="px-6 py-4 font-bold text-primary">{t.tracking_code}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{t.client_name}</div>
                      <div className="text-muted-foreground text-xs mt-0.5">{t.service_type}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 text-xs font-semibold rounded-full ${statusMap[t.status]?.color || 'bg-muted text-muted-foreground'}`}
                      >
                        {statusMap[t.status]?.label || t.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {t.video_url ? (
                          <PlayCircle className="w-5 h-5 text-blue-500" title="Có Video" />
                        ) : (
                          <PlayCircle className="w-5 h-5 text-slate-200" />
                        )}
                        {t.certificate_url ? (
                          <FileCheck className="w-5 h-5 text-primary" title="Có Chứng nhận" />
                        ) : (
                          <FileCheck className="w-5 h-5 text-slate-200" />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => openEditModal(t)}
                        className="text-primary hover:text-primary-soft-foreground font-medium text-sm mr-4"
                      >
                        Cập nhật
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="text-red-500 hover:text-red-400 font-medium text-sm"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card rounded-2xl shadow-xl w-full max-w-lg relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-border flex justify-between items-center">
                <h3 className="text-xl font-bold text-foreground">
                  {editingId ? 'Cập nhật Tracking' : 'Tạo Mã Tracking Mới'}
                </h3>
              </div>

              <div className="p-6 overflow-y-auto">
                <form id="trackingForm" onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground/80 mb-1">
                      Mã Tracking
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={formData.tracking_code}
                        onChange={e => setFormData({ ...formData, tracking_code: e.target.value })}
                        className="flex-1 px-4 py-2 bg-muted/60 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary font-mono font-bold"
                        readOnly={!!editingId}
                        required
                      />
                      {!editingId && (
                        <button
                          type="button"
                          onClick={generateCode}
                          className="px-3 py-2 bg-muted text-foreground/80 rounded-lg hover:bg-slate-300 font-medium text-sm"
                        >
                          Tạo ngẫu nhiên
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground/80 mb-1">
                      Khách hàng / Doanh nghiệp
                    </label>
                    <input
                      type="text"
                      value={formData.client_name}
                      onChange={e => setFormData({ ...formData, client_name: e.target.value })}
                      className="w-full px-4 py-2 bg-muted/60 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground/80 mb-1">
                      Loại Dịch vụ
                    </label>
                    <select
                      value={formData.service_type}
                      onChange={e => setFormData({ ...formData, service_type: e.target.value })}
                      className="w-full px-4 py-2 bg-muted/60 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                    >
                      <option value="Tiêu hủy giấy">Tiêu hủy giấy bảo mật</option>
                      <option value="Xử lý chất thải nguy hại">Xử lý chất thải nguy hại</option>
                    </select>
                  </div>

                  {editingId && (
                    <>
                      <div>
                        <label className="block text-sm font-semibold text-foreground/80 mb-1">
                          Trạng thái Tiến độ
                        </label>
                        <select
                          value={formData.status}
                          onChange={e => setFormData({ ...formData, status: e.target.value })}
                          className="w-full px-4 py-2 bg-muted/60 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                        >
                          <option value="received">Đã tiếp nhận yêu cầu</option>
                          <option value="processing">Đang tiến hành tiêu hủy</option>
                          <option value="destroyed">Đã tiêu hủy xong (Chờ xuất GCN)</option>
                          <option value="completed">Hoàn tất (Đã cấp Giấy chứng nhận)</option>
                        </select>
                      </div>

                      <div className="pt-2 border-t border-border">
                        <label className="block text-sm font-semibold text-foreground/80 mb-1 flex items-center gap-2">
                          <Video className="w-4 h-4 text-muted-foreground" /> Link Video Tiêu hủy
                          (Youtube/Drive)
                        </label>
                        <input
                          type="url"
                          value={formData.video_url}
                          onChange={e => setFormData({ ...formData, video_url: e.target.value })}
                          placeholder="https://youtu.be/..."
                          className="w-full px-4 py-2 bg-muted/60 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground/80 mb-1 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-muted-foreground" /> Link Tải File PDF (Giấy
                          chứng nhận)
                        </label>
                        <input
                          type="url"
                          value={formData.certificate_url}
                          onChange={e =>
                            setFormData({ ...formData, certificate_url: e.target.value })
                          }
                          placeholder="https://drive.google.com/..."
                          className="w-full px-4 py-2 bg-muted/60 border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                        />
                      </div>
                    </>
                  )}
                </form>
              </div>

              <div className="p-6 border-t border-border bg-muted/60 flex justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 text-muted-foreground font-medium hover:bg-muted rounded-lg transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  form="trackingForm"
                  className="px-5 py-2.5 bg-primary text-primary-foreground font-medium hover:bg-primary-hover rounded-lg transition-colors shadow-sm"
                >
                  {editingId ? 'Lưu Thay Đổi' : 'Tạo Mã'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
